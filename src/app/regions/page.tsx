import Link from 'next/link'

export default function RegionsPage() {
  const regions = [
    { slug: 'istanbul', name: 'İstanbul', description: 'Türkiye\'nin en büyük şehri' },
    { slug: 'ankara', name: 'Ankara', description: 'Türkiye\'nin başkenti' },
    { slug: 'izmir', name: 'İzmir', description: 'Ege\'nin incisi' },
    { slug: 'antalya', name: 'Antalya', description: 'Turizm cenneti' },
    { slug: 'bursa', name: 'Bursa', description: 'Yeşil Bursa' },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Bölgeler</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {regions.map((region) => (
          <Link
            key={region.slug}
            href={`/pages/regions/${region.slug}`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-2">{region.name}</h2>
            <p className="text-gray-600">{region.description}</p>
            <div className="mt-4 text-blue-600 font-medium">
              Otelleri Görüntüle →
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
} 