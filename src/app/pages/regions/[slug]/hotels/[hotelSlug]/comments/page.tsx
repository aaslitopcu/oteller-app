import Link from 'next/link'
import { notFound } from 'next/navigation'

interface CommentsPageProps {
  params: {
    slug: string
    hotelSlug: string
  }
}

export default function CommentsPage({ params }: CommentsPageProps) {
  const hotels = {
    'istanbul-hilton': {
      name: 'İstanbul Hilton',
      region: 'İstanbul',
      comments: [
        {
          id: 1,
          author: 'Ahmet Yılmaz',
          rating: 5,
          date: '2024-01-15',
          comment: 'Harika bir otel! Boğaz manzarası muhteşem, personel çok ilgili ve profesyonel. Odalar çok temiz ve konforlu. Kesinlikle tekrar geleceğim.',
          helpful: 12
        },
        {
          id: 2,
          author: 'Ayşe Kaya',
          rating: 4,
          date: '2024-01-10',
          comment: 'Çok güzel bir otel, konumu mükemmel. Spa ve havuz çok iyi. Sadece kahvaltı biraz pahalıydı ama genel olarak çok memnun kaldım.',
          helpful: 8
        },
        {
          id: 3,
          author: 'Mehmet Demir',
          rating: 5,
          date: '2024-01-05',
          comment: 'İş seyahati için geldim ve çok memnun kaldım. İş toplantıları için ideal ortam, WiFi hızlı, odalar sessiz. Mükemmel bir deneyim.',
          helpful: 15
        }
      ]
    },
    'istanbul-ritz': {
      name: 'İstanbul Ritz Carlton',
      region: 'İstanbul',
      comments: [
        {
          id: 1,
          author: 'Fatma Özkan',
          rating: 5,
          date: '2024-01-12',
          comment: 'Lüks ve konfor bir arada! Tarihi yarımadada muhteşem konum. Restoran çok iyi, personel mükemmel. Fiyatına değer.',
          helpful: 20
        },
        {
          id: 2,
          author: 'Ali Yıldız',
          rating: 4,
          date: '2024-01-08',
          comment: 'Çok güzel otel, odalar lüks. Spa harika ama biraz pahalı. Genel olarak çok memnun kaldım.',
          helpful: 11
        }
      ]
    },
    'ankara-hilton': {
      name: 'Ankara Hilton',
      region: 'Ankara',
      comments: [
        {
          id: 1,
          author: 'Zeynep Arslan',
          rating: 4,
          date: '2024-01-14',
          comment: 'Ankara\'nın merkezinde çok güzel bir otel. İş için ideal, toplantı salonları çok iyi. Odalar temiz ve konforlu.',
          helpful: 9
        }
      ]
    }
  }

  const hotel = hotels[params.hotelSlug as keyof typeof hotels]

  if (!hotel) {
    notFound()
  }

  const renderStars = (rating: number) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Link href={`/pages/regions/${params.slug}/hotels/${params.hotelSlug}`} className="text-blue-600 hover:text-blue-800 mb-4 inline-block">
          ← {hotel.name} Detaylarına Dön
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">{hotel.name} - Yorumlar</h1>
        <p className="text-gray-600 mt-2">{hotel.region} bölgesindeki otel yorumları</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Yorum Ekle</h2>
        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Ad Soyad</label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Adınızı ve soyadınızı girin"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Puan</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>5 Yıldız</option>
                <option>4 Yıldız</option>
                <option>3 Yıldız</option>
                <option>2 Yıldız</option>
                <option>1 Yıldız</option>
              </select>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Yorumunuz</label>
            <textarea
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Deneyiminizi paylaşın..."
            />
          </div>
          
          <button
            type="submit"
            className="bg-blue-600 text-white py-2 px-6 rounded-md hover:bg-blue-700 transition-colors duration-200 font-medium"
          >
            Yorum Gönder
          </button>
        </form>
      </div>

      <div className="space-y-6">
        {hotel.comments.map((comment) => (
          <div key={comment.id} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{comment.author}</h3>
                <div className="flex items-center mt-1">
                  <span className="text-yellow-500 text-lg">{renderStars(comment.rating)}</span>
                  <span className="ml-2 text-sm text-gray-500">{comment.date}</span>
                </div>
              </div>
              <button className="text-gray-400 hover:text-gray-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
                </svg>
              </button>
            </div>
            
            <p className="text-gray-700 mb-4">{comment.comment}</p>
            
            <div className="flex items-center justify-between">
              <button className="flex items-center text-gray-500 hover:text-blue-600 transition-colors duration-200">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                </svg>
                Faydalı ({comment.helpful})
              </button>
              
              <button className="text-gray-500 hover:text-blue-600 transition-colors duration-200">
                Yanıtla
              </button>
            </div>
          </div>
        ))}
      </div>

      {hotel.comments.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <svg className="mx-auto h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Henüz yorum yok</h3>
          <p className="text-gray-500">Bu otel için ilk yorumu siz yapın!</p>
        </div>
      )}
    </div>
  )
} 