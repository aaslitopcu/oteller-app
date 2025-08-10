import Link from 'next/link'

export default function PagesIndex() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Sayfalar</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link
          href="/pages/regions"
          className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200"
        >
          <div className="text-4xl mb-4">🏨</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Bölgeler ve Oteller</h2>
          <p className="text-gray-600 mb-4">Türkiye'nin farklı bölgelerindeki otelleri keşfedin</p>
          <div className="text-blue-600 font-medium">
            Giriş Yap →
          </div>
        </Link>
        
        {/* Future pages can be added here */}
        <div className="p-6 bg-gray-100 rounded-lg">
          <div className="text-4xl mb-4">🚧</div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Yakında</h2>
          <p className="text-gray-500 mb-4">Daha fazla özellik yakında eklenecek</p>
          <div className="text-gray-400 font-medium">
            Geliştiriliyor
          </div>
        </div>
      </div>
    </div>
  )
} 