import Link from 'next/link'
import { notFound } from 'next/navigation'

interface RegionPageProps {
  params: {
    slug: string
  }
}

export default function RegionPage({ params }: RegionPageProps) {
  const regions = {
    istanbul: {
      name: 'İstanbul',
      description: 'Türkiye\'nin en büyük şehri',
      hotels: [
        { slug: 'istanbul-hilton', name: 'İstanbul Hilton', rating: 4.5, price: '₺2000' },
        { slug: 'istanbul-ritz', name: 'İstanbul Ritz Carlton', rating: 4.8, price: '₺3500' },
        { slug: 'istanbul-four-seasons', name: 'Four Seasons İstanbul', rating: 4.7, price: '₺4000' },
      ]
    },
    ankara: {
      name: 'Ankara',
      description: 'Türkiye\'nin başkenti',
      hotels: [
        { slug: 'ankara-hilton', name: 'Ankara Hilton', rating: 4.3, price: '₺1500' },
        { slug: 'ankara-sheraton', name: 'Sheraton Ankara', rating: 4.2, price: '₺1800' },
      ]
    },
    izmir: {
      name: 'İzmir',
      description: 'Ege\'nin incisi',
      hotels: [
        { slug: 'izmir-hilton', name: 'İzmir Hilton', rating: 4.4, price: '₺1600' },
        { slug: 'izmir-renaissance', name: 'Renaissance İzmir', rating: 4.1, price: '₺1400' },
      ]
    },
    antalya: {
      name: 'Antalya',
      description: 'Turizm cenneti',
      hotels: [
        { slug: 'antalya-calista', name: 'Calista Luxury Resort', rating: 4.6, price: '₺2500' },
        { slug: 'antalya-ramada', name: 'Ramada Antalya', rating: 4.0, price: '₺1200' },
      ]
    },
    bursa: {
      name: 'Bursa',
      description: 'Yeşil Bursa',
      hotels: [
        { slug: 'bursa-hilton', name: 'Bursa Hilton', rating: 4.2, price: '₺1300' },
        { slug: 'bursa-uludag', name: 'Uludağ Resort', rating: 4.4, price: '₺1800' },
      ]
    }
  }

  const region = regions[params.slug as keyof typeof regions]

  if (!region) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Link href="/pages/regions" className="text-blue-600 hover:text-blue-800 mb-4 inline-block">
          ← Bölgelere Dön
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">{region.name}</h1>
        <p className="text-gray-600 mt-2">{region.description}</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {region.hotels.map((hotel) => (
          <Link
            key={hotel.slug}
            href={`/pages/regions/${params.slug}/hotels/${hotel.slug}`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-2">{hotel.name}</h2>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center">
                <span className="text-yellow-500">★</span>
                <span className="ml-1 text-gray-700">{hotel.rating}</span>
              </div>
              <span className="text-green-600 font-semibold">{hotel.price}</span>
            </div>
            <div className="text-blue-600 font-medium">
              Detayları Görüntüle →
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
} 