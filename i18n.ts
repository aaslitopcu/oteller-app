import { getRequestConfig } from 'next-intl/server';

async function fetchLanguages() {
  try {
    const response = await fetch('https://api.example.com/languages', {
      cache: 'no-store' 
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch languages');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching languages:', error);
    
    return [
      { code: 'tr', name: 'Türkçe', flag: '🇹🇷', messages: 'tr.json' },
      { code: 'en', name: 'English', flag: '🇺🇸', messages: 'en.json' },
    ];
  }
}

export default getRequestConfig(async ({ locale }) => {
  if (!locale) locale = 'tr'; 

  // Default messages for Turkish
  const defaultMessages = {
    common: {
      hotelSystem: "Otel Sistemi",
      regions: "Bölgeler",
      homepage: "Ana Sayfa",
      hotels: "Oteller",
      comments: "Yorumlar",
      booking: "Rezervasyon",
      search: "Ara",
      filter: "Filtrele",
      sort: "Sırala"
    },
    regions: {
      title: "Bölgeler",
      istanbul: "İstanbul",
      ankara: "Ankara",
      izmir: "İzmir",
      antalya: "Antalya",
      bursa: "Bursa",
      viewHotels: "Otelleri Görüntüle"
    },
    hotels: {
      title: "Oteller",
      rating: "Puan",
      price: "Fiyat",
      amenities: "Özellikler",
      address: "Adres",
      phone: "Telefon",
      viewDetails: "Detayları Görüntüle",
      bookNow: "Rezervasyon Yap"
    }
  };

  // English messages
  const englishMessages = {
    common: {
      hotelSystem: "Hotel System",
      regions: "Regions",
      homepage: "Homepage",
      hotels: "Hotels",
      comments: "Comments",
      booking: "Booking",
      search: "Search",
      filter: "Filter",
      sort: "Sort"
    },
    regions: {
      title: "Regions",
      istanbul: "Istanbul",
      ankara: "Ankara",
      izmir: "Izmir",
      antalya: "Antalya",
      bursa: "Bursa",
      viewHotels: "View Hotels"
    },
    hotels: {
      title: "Hotels",
      rating: "Rating",
      price: "Price",
      amenities: "Amenities",
      address: "Address",
      phone: "Phone",
      viewDetails: "View Details",
      bookNow: "Book Now"
    }
  };

  const messages = locale === 'en' ? englishMessages : defaultMessages;
  
  return { messages, locale };
}); 