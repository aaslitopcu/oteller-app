import Link from 'next/link'
import { notFound } from 'next/navigation'

interface HotelDetailPageProps {
  params: {
    slug: string
    hotelSlug: string
  }
}

export default function HotelDetailPage({ params }: HotelDetailPageProps) {
  const hotels = {
    'istanbul-hilton': {
      name: 'İstanbul Hilton',
      region: 'İstanbul',
      description: 'Boğaz manzaralı lüks otel',
      rating: 4.5,
      price: '₺2000',
      amenities: ['WiFi', 'Spa', 'Havuz', 'Restoran', 'Bar'],
      address: 'Cumhuriyet Caddesi, Harbiye, İstanbul',
      phone: '+90 212 315 60 00',
      images: ['/hotel1.jpg', '/hotel2.jpg', '/hotel3.jpg']
    },
    'istanbul-ritz': {
      name: 'İstanbul Ritz Carlton',
      region: 'İstanbul',
      description: 'Tarihi yarımadada 5 yıldızlı konaklama',
      rating: 4.8,
      price: '₺3500',
      amenities: ['WiFi', 'Spa', 'Havuz', 'Restoran', 'Bar', 'Gym'],
      address: 'Suzer Plaza, Askerocagi Caddesi, İstanbul',
      phone: '+90 212 334 44 44',
      images: ['/hotel4.jpg', '/hotel5.jpg', '/hotel6.jpg']
    },
    'ankara-hilton': {
      name: 'Ankara Hilton',
      region: 'Ankara',
      description: 'Başkentin merkezinde konforlu konaklama',
      rating: 4.3,
      price: '₺1500',
      amenities: ['WiFi', 'Havuz', 'Restoran', 'Bar'],
      address: 'Tahran Caddesi, Çankaya, Ankara',
      phone: '+90 312 455 00 00',
      images: ['/hotel7.jpg', '/hotel8.jpg']
    }
  }

  const hotel = hotels[params.hotelSlug as keyof typeof hotels]

  if (!hotel) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Link href={`/pages/regions/${params.slug}`} className="text-blue-600 hover:text-blue-800 mb-4 inline-block">
          ← {hotel.region} Otellerine Dön
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">{hotel.name}</h1>
        <p className="text-gray-600 mt-2">{hotel.description}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Hotel Information */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Otel Bilgileri</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="text-sm font-medium text-gray-500">Adres</label>
                <p className="text-gray-900">{hotel.address}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Telefon</label>
                <p className="text-gray-900">{hotel.phone}</p>
              </div>
            </div>

            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <span className="text-yellow-500 text-2xl">★</span>
                <span className="ml-2 text-gray-700 text-lg">{hotel.rating}</span>
              </div>
              <span className="text-green-600 font-bold text-2xl">{hotel.price}</span>
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-3">Özellikler</h3>
            <div className="flex flex-wrap gap-2">
              {hotel.amenities.map((amenity) => (
                <span
                  key={amenity}
                  className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                >
                  {amenity}
                </span>
              ))}
            </div>
          </div>

          {/* Comments Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Yorumlar</h2>
              <Link
                href={`/pages/regions/${params.slug}/hotels/${params.hotelSlug}/comments`}
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                Tüm Yorumları Görüntüle →
              </Link>
            </div>
            
            <div className="space-y-4">
              <div className="border-b pb-4">
                <div className="flex items-center mb-2">
                  <span className="text-yellow-500">★★★★★</span>
                  <span className="ml-2 text-sm text-gray-600">Ahmet Y.</span>
                </div>
                <p className="text-gray-700">Harika bir otel, kesinlikle tavsiye ederim!</p>
              </div>
              
              <div className="border-b pb-4">
                <div className="flex items-center mb-2">
                  <span className="text-yellow-500">★★★★☆</span>
                  <span className="ml-2 text-sm text-gray-600">Ayşe K.</span>
                </div>
                <p className="text-gray-700">Çok temiz ve konforlu, personel çok ilgili.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Rezervasyon</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Giriş Tarihi</label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Çıkış Tarihi</label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Kişi Sayısı</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>1 Kişi</option>
                  <option>2 Kişi</option>
                  <option>3 Kişi</option>
                  <option>4 Kişi</option>
                </select>
              </div>
              
              <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200 font-medium">
                Rezervasyon Yap
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 