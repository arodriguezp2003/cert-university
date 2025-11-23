import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db";
import { issueCertificate, hashString, burnTokensFromUniversity } from "@/lib/blockchain";
import { ethers } from "ethers";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { universityId, studentName, studentEmail, certificateName, expirationDate, metadataURI } = body;

    // Validate input
    if (!universityId || !studentName || !studentEmail || !certificateName) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Get university data
    const universityResult = await query(
      `SELECT id, name, wallet_address, credits
       FROM universities
       WHERE id = $1`,
      [universityId]
    );

    if (universityResult.rows.length === 0) {
      return NextResponse.json(
        { error: "University not found" },
        { status: 404 }
      );
    }

    const university = universityResult.rows[0];

    // Check if university has enough credits
    if (university.credits < 1) {
      return NextResponse.json(
        { error: "Insufficient credits" },
        { status: 400 }
      );
    }

    // Generate certificate ID (unique hash)
    const timestamp = Math.floor(Date.now() / 1000);
    const nonce = Math.floor(Math.random() * 1000000);
    const certId = ethers.keccak256(
      ethers.solidityPacked(
        ["address", "string", "uint256", "uint256"],
        [university.wallet_address, studentEmail.toLowerCase(), timestamp, nonce]
      )
    );

    // Hash sensitive data
    const personNameHash = hashString(studentName.trim());
    const emailHash = hashString(studentEmail.toLowerCase().trim());

    // Convert expiration date to timestamp (or 0 if not provided)
    let expirationTimestamp = 0;
    if (expirationDate) {
      expirationTimestamp = Math.floor(new Date(expirationDate).getTime() / 1000);
    }

    try {
      // Issue certificate on blockchain
      const txHash = await issueCertificate({
        certId,
        university: university.wallet_address,
        certificateName,
        personNameHash,
        emailHash,
        issueDate: timestamp,
        expirationDate: expirationTimestamp,
        metadataURI: metadataURI || "",
      });

      // Burn 1 token from university
      try {
        await burnTokensFromUniversity(university.wallet_address, 1);
      } catch (burnError) {
        console.error("Token burn error:", burnError);
        // Continue even if burn fails - the important part is the certificate was issued
      }

      // Update database
      await query(
        `UPDATE universities
         SET credits = credits - 1,
             updated_at = CURRENT_TIMESTAMP
         WHERE id = $1`,
        [universityId]
      );

      // Save certificate to database
      await query(
        `INSERT INTO certificates (
          cert_id, university_id, student_name, student_email,
          certificate_name, person_name_hash, email_hash,
          issue_date, expiration_date, metadata_uri, tx_hash, valid
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`,
        [
          certId,
          universityId,
          studentName,
          studentEmail,
          certificateName,
          personNameHash,
          emailHash,
          timestamp,
          expirationTimestamp,
          metadataURI || "",
          txHash,
          true,
        ]
      );

      return NextResponse.json(
        {
          success: true,
          message: "Certificate issued successfully",
          certId,
          txHash,
          issueDate: timestamp,
        },
        { status: 201 }
      );
    } catch (blockchainError: any) {
      console.error("Blockchain error:", blockchainError);
      return NextResponse.json(
        { error: "Failed to issue certificate on blockchain: " + blockchainError.message },
        { status: 500 }
      );
    }
  } catch (error: any) {
    console.error("Issue certificate error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
