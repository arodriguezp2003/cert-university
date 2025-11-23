import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 to-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-primary-600">🎓 Certunivertity</h1>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href="/login"
                className="text-gray-700 hover:text-primary-600 font-medium"
              >
                Iniciar Sesión
              </Link>
              <Link
                href="/register"
                className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
              >
                Comenzar Gratis
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Certificados Universitarios
            <br />
            <span className="text-primary-600">Verificados en Blockchain</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Emite títulos digitales imposibles de falsificar usando Ethereum.
            Verificación global e instantánea con seguridad criptográfica.
          </p>
          <Link
            href="/register"
            className="inline-block bg-primary-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg"
          >
            Comenzar Gratis
          </Link>
          <p className="mt-4 text-sm text-gray-500">
            ⚡ 5 créditos gratuitos para probar la plataforma
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            ¿Cómo funciona?
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">1️⃣</span>
              </div>
              <h4 className="text-xl font-semibold mb-2">Registra tu institución</h4>
              <p className="text-gray-600">
                Crea tu cuenta y asocia tu wallet de MetaMask en la red Sepolia.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">2️⃣</span>
              </div>
              <h4 className="text-xl font-semibold mb-2">Obtén créditos CertUni</h4>
              <p className="text-gray-600">
                Recibe 5 créditos gratuitos para probar la plataforma. 1 CertUni = 1 certificado.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">3️⃣</span>
              </div>
              <h4 className="text-xl font-semibold mb-2">Emite certificados verificados</h4>
              <p className="text-gray-600">
                Cada certificado queda registrado en blockchain y puede verificarse vía QR.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Beneficios
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex items-start gap-4">
              <div className="text-3xl">✅</div>
              <div>
                <h4 className="text-xl font-semibold mb-2">Verificación global e instantánea</h4>
                <p className="text-gray-600">
                  Cualquier persona en el mundo puede verificar la autenticidad de un certificado en segundos.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="text-3xl">🔐</div>
              <div>
                <h4 className="text-xl font-semibold mb-2">Seguridad criptográfica por diseño</h4>
                <p className="text-gray-600">
                  Los certificados están protegidos por la blockchain de Ethereum, imposibles de alterar.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="text-3xl">📱</div>
              <div>
                <h4 className="text-xl font-semibold mb-2">Integración con QR</h4>
                <p className="text-gray-600">
                  Genera códigos QR para verificación rápida desde cualquier dispositivo móvil.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="text-3xl">🚫</div>
              <div>
                <h4 className="text-xl font-semibold mb-2">Evita falsificaciones</h4>
                <p className="text-gray-600">
                  La tecnología blockchain hace prácticamente imposible falsificar o duplicar títulos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meta-Transactions Info */}
      <section className="bg-primary-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-6">
            🔥 Tecnología Gasless (Meta-Transacciones)
          </h3>
          <p className="text-lg text-gray-700 mb-4">
            Utilizamos <strong>meta-transacciones relayed</strong> para ofrecer una experiencia sin fricciones:
          </p>
          <ul className="text-left max-w-2xl mx-auto space-y-3 text-gray-700">
            <li className="flex items-start gap-2">
              <span>✓</span>
              <span>MetaMask pide confirmación - el usuario controla la autorización</span>
            </li>
            <li className="flex items-start gap-2">
              <span>✓</span>
              <span>No necesitas pagar gas - el sistema lo paga por ti</span>
            </li>
            <li className="flex items-start gap-2">
              <span>✓</span>
              <span>El certificado queda emitido con tu dirección real</span>
            </li>
            <li className="flex items-start gap-2">
              <span>✓</span>
              <span>100% seguro - La firma se verifica con ECDSA</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Demo Notice */}
      <section className="bg-yellow-50 border-y border-yellow-200 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg text-yellow-900">
            <strong>⚠️ Nota de MVP:</strong> Esta demo otorga 5 créditos gratuitos para probar
            el flujo completo de emisión de certificados en blockchain. No se procesan pagos reales;
            todo el flujo de compra de tokens es simulado para propósitos de demostración.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-6">
            ¿Listo para comenzar?
          </h3>
          <p className="text-lg text-gray-600 mb-8">
            Registra tu institución ahora y recibe 5 créditos gratuitos para emitir certificados.
          </p>
          <Link
            href="/register"
            className="inline-block bg-primary-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg"
          >
            Comenzar Gratis
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            © 2025 Certunivertity - MVP de demostración para certificados universitarios en blockchain
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Red Sepolia • Ethereum • Meta-Transacciones
          </p>
        </div>
      </footer>
    </div>
  );
}
