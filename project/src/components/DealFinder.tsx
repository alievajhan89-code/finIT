import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Search, ExternalLink, Tag, MapPin, TrendingDown, Star } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Deal {
  id: string;
  title: string;
  price: number;
  originalPrice: number;
  discount: number;
  store: string;
  url: string;
  region: string;
  image: string;
  rating: number;
  category: string;
}

// Expanded mock deal database with Azerbaijan deals
const mockDeals: Deal[] = [
  // Azerbaijan Deals - Electronics
  {
    id: 'az1',
    title: 'Noutbuk - Dell XPS 13',
    price: 1899,
    originalPrice: 2499,
    discount: 24,
    store: 'Kontakt Home',
    url: 'https://kontakt.az',
    region: 'Azerbaijan',
    image: 'https://images.unsplash.com/photo-1593642532400-2682810df593?w=400',
    rating: 4.8,
    category: 'electronics'
  },
  {
    id: 'az2',
    title: 'Smartfon - iPhone 14 Pro',
    price: 2299,
    originalPrice: 2799,
    discount: 18,
    store: 'İrşad Elektronics',
    url: 'https://irshad.az',
    region: 'Azerbaijan',
    image: 'https://images.unsplash.com/photo-1592286927505-02fc61d7e2ed?w=400',
    rating: 4.9,
    category: 'electronics'
  },
  {
    id: 'az3',
    title: 'Smartfon - Samsung Galaxy S23',
    price: 1699,
    originalPrice: 2199,
    discount: 23,
    store: 'Kontakt Home',
    url: 'https://kontakt.az',
    region: 'Azerbaijan',
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400',
    rating: 4.7,
    category: 'electronics'
  },
  {
    id: 'az4',
    title: 'Planşet - iPad Air 2024',
    price: 1299,
    originalPrice: 1599,
    discount: 19,
    store: 'Apple Store Baku',
    url: 'https://apple.az',
    region: 'Azerbaijan',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400',
    rating: 4.8,
    category: 'electronics'
  },
  {
    id: 'az5',
    title: 'Qulaqcıqlar - AirPods Pro 2',
    price: 499,
    originalPrice: 649,
    discount: 23,
    store: 'Apple Store Baku',
    url: 'https://apple.az',
    region: 'Azerbaijan',
    image: 'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=400',
    rating: 4.6,
    category: 'electronics'
  },

  // Azerbaijan Deals - Home Appliances
  {
    id: 'az6',
    title: 'Soyuducu - Samsung Side by Side',
    price: 2399,
    originalPrice: 2999,
    discount: 20,
    store: 'Baku Electronics',
    url: 'https://bakuelektronics.az',
    region: 'Azerbaijan',
    image: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=400',
    rating: 4.5,
    category: 'appliances'
  },
  {
    id: 'az7',
    title: 'Paltaryuyan - Bosch 9kg',
    price: 1299,
    originalPrice: 1699,
    discount: 24,
    store: 'Araz Market',
    url: 'https://arazmarket.az',
    region: 'Azerbaijan',
    image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=400',
    rating: 4.7,
    category: 'appliances'
  },
  {
    id: 'az8',
    title: 'Qaz sobası - Gorenje 4 Burner',
    price: 899,
    originalPrice: 1199,
    discount: 25,
    store: 'Optimal',
    url: 'https://optimal.az',
    region: 'Azerbaijan',
    image: 'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=400',
    rating: 4.4,
    category: 'appliances'
  },
  {
    id: 'az9',
    title: 'Mikrodalğalı soba - LG 25L',
    price: 399,
    originalPrice: 549,
    discount: 27,
    store: 'Kontakt Home',
    url: 'https://kontakt.az',
    region: 'Azerbaijan',
    image: 'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=400',
    rating: 4.3,
    category: 'appliances'
  },

  // Azerbaijan Deals - Furniture
  {
    id: 'az10',
    title: 'Divan dəsti - Modern 3+2+1',
    price: 2499,
    originalPrice: 3299,
    discount: 24,
    store: 'Mebel Mağazası',
    url: 'https://mebel.az',
    region: 'Azerbaijan',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400',
    rating: 4.6,
    category: 'furniture'
  },
  {
    id: 'az11',
    title: 'Yataq dəsti - King Size',
    price: 1899,
    originalPrice: 2499,
    discount: 24,
    store: 'İdeal Mebel',
    url: 'https://idealmebel.az',
    region: 'Azerbaijan',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400',
    rating: 4.5,
    category: 'furniture'
  },
  {
    id: 'az12',
    title: 'Yemək masası dəsti - 6 nəfərlik',
    price: 1299,
    originalPrice: 1799,
    discount: 28,
    store: 'Mebel Market',
    url: 'https://mebelmarket.az',
    region: 'Azerbaijan',
    image: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?w=400',
    rating: 4.4,
    category: 'furniture'
  },

  // Azerbaijan Deals - Fashion
  {
    id: 'az13',
    title: 'Kişi kostyumu - Boss Collection',
    price: 899,
    originalPrice: 1299,
    discount: 31,
    store: 'Dəri Palace',
    url: 'https://deripalace.az',
    region: 'Azerbaijan',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400',
    rating: 4.7,
    category: 'fashion'
  },
  {
    id: 'az14',
    title: 'Qadın ayaqqabısı - Nike Air Max',
    price: 299,
    originalPrice: 449,
    discount: 33,
    store: 'Sport Zone',
    url: 'https://sportzone.az',
    region: 'Azerbaijan',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400',
    rating: 4.6,
    category: 'fashion'
  },
  {
    id: 'az15',
    title: 'Dəri çanta - Gucci Style',
    price: 599,
    originalPrice: 899,
    discount: 33,
    store: 'Luxury Bags',
    url: 'https://luxurybags.az',
    region: 'Azerbaijan',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400',
    rating: 4.8,
    category: 'fashion'
  },

  // Azerbaijan Deals - Sports & Outdoor
  {
    id: 'az16',
    title: 'Velosiped - Mountain Bike Pro',
    price: 899,
    originalPrice: 1299,
    discount: 31,
    store: 'Decathlon Baku',
    url: 'https://decathlon.az',
    region: 'Azerbaijan',
    image: 'https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=400',
    rating: 4.5,
    category: 'sports'
  },
  {
    id: 'az17',
    title: 'Fitnes Abunəliyi - 1 illik',
    price: 599,
    originalPrice: 899,
    discount: 33,
    store: 'World Class Gym',
    url: 'https://worldclass.az',
    region: 'Azerbaijan',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400',
    rating: 4.9,
    category: 'sports'
  },
  {
    id: 'az18',
    title: 'Yoga dəstəsi - Premium Mat + Blocks',
    price: 149,
    originalPrice: 229,
    discount: 35,
    store: 'Sport Life',
    url: 'https://sportlife.az',
    region: 'Azerbaijan',
    image: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=400',
    rating: 4.4,
    category: 'sports'
  },

  // Azerbaijan Deals - Beauty & Personal Care
  {
    id: 'az19',
    title: 'Parfüm - Dior Sauvage 100ml',
    price: 299,
    originalPrice: 399,
    discount: 25,
    store: 'Sephora Baku',
    url: 'https://sephora.az',
    region: 'Azerbaijan',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400',
    rating: 4.8,
    category: 'beauty'
  },
  {
    id: 'az20',
    title: 'Saç qurutma maşını - Dyson Supersonic',
    price: 899,
    originalPrice: 1199,
    discount: 25,
    store: 'Beauty Store',
    url: 'https://beautystore.az',
    region: 'Azerbaijan',
    image: 'https://images.unsplash.com/photo-1522338140262-f46f5913618a?w=400',
    rating: 4.9,
    category: 'beauty'
  },

  // Azerbaijan Deals - Kids & Toys
  {
    id: 'az21',
    title: 'Uşaq velosipedi - 12 düym',
    price: 299,
    originalPrice: 429,
    discount: 30,
    store: 'Kids Zone',
    url: 'https://kidszone.az',
    region: 'Azerbaijan',
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=400',
    rating: 4.6,
    category: 'kids'
  },
  {
    id: 'az22',
    title: 'LEGO dəsti - Star Wars Collection',
    price: 199,
    originalPrice: 299,
    discount: 33,
    store: 'Toys R Us Baku',
    url: 'https://toysrus.az',
    region: 'Azerbaijan',
    image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400',
    rating: 4.7,
    category: 'kids'
  },

  // Azerbaijan Deals - Books & Education
  {
    id: 'az23',
    title: 'İngilis dili kursu - 3 aylıq',
    price: 399,
    originalPrice: 599,
    discount: 33,
    store: 'British Council',
    url: 'https://britishcouncil.az',
    region: 'Azerbaijan',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400',
    rating: 4.9,
    category: 'education'
  },
  {
    id: 'az24',
    title: 'Kitab dəsti - Bestseller Collection',
    price: 149,
    originalPrice: 229,
    discount: 35,
    store: 'Ali və Nino',
    url: 'https://alinino.az',
    region: 'Azerbaijan',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400',
    rating: 4.5,
    category: 'education'
  },
];

export function DealFinder() {
  const { t, formatCurrency, language } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [deals, setDeals] = useState<Deal[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [sortBy, setSortBy] = useState<'discount' | 'price' | 'rating'>('discount');

  const handleSearch = async () => {
    setIsSearching(true);
    
    // Simulate AI search delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Filter and sort deals
    let filtered = mockDeals.filter(deal => {
      const matchesQuery = searchQuery.toLowerCase() === '' || 
                          deal.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = category === 'all' || deal.category === category;
      const matchesRegion = deal.region === 'Azerbaijan'; // Only Azerbaijan deals
      return matchesQuery && matchesCategory && matchesRegion;
    });

    // Sort deals
    filtered.sort((a, b) => {
      if (sortBy === 'discount') return b.discount - a.discount;
      if (sortBy === 'price') return a.price - b.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });

    setDeals(filtered);
    setIsSearching(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2>{t('deals.title')}</h2>
        <p className="text-gray-600 dark:text-gray-300">{t('deals.subtitle')}</p>
      </div>

      {/* Search Section */}
      <Card>
        <CardHeader>
          <CardTitle>Search for Deals</CardTitle>
          <CardDescription>
            Find the best prices and offers in Azerbaijan
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2 space-y-2">
              <Label>{t('deals.search')}</Label>
              <Input
                placeholder="e.g., noutbuk, telefon, mebel..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
            <div className="space-y-2">
              <Label>Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="electronics">Electronics</SelectItem>
                  <SelectItem value="appliances">Home Appliances</SelectItem>
                  <SelectItem value="furniture">Furniture</SelectItem>
                  <SelectItem value="fashion">Fashion</SelectItem>
                  <SelectItem value="sports">Sports</SelectItem>
                  <SelectItem value="beauty">Beauty</SelectItem>
                  <SelectItem value="kids">Kids & Toys</SelectItem>
                  <SelectItem value="education">Education</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Sort By</Label>
              <Select value={sortBy} onValueChange={(v) => setSortBy(v as any)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="discount">Biggest Discount</SelectItem>
                  <SelectItem value="price">Lowest Price</SelectItem>
                  <SelectItem value="rating">Highest Rating</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button onClick={handleSearch} className="w-full" disabled={isSearching}>
            <Search className="h-4 w-4 mr-2" />
            {isSearching ? t('deals.searching') : 'Search Deals'}
          </Button>
        </CardContent>
      </Card>

      {/* Deals Grid */}
      {deals.length > 0 ? (
        <div>
          <div className="mb-4 text-sm text-gray-600 dark:text-gray-300">
            Found {deals.length} deals • Sorted by {sortBy === 'discount' ? 'Discount' : sortBy === 'price' ? 'Price' : 'Rating'}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {deals.map(deal => (
              <Card key={deal.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video overflow-hidden bg-gray-200">
                  <ImageWithFallback
                    src={deal.image}
                    alt={deal.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-lg line-clamp-2">{deal.title}</CardTitle>
                    <Badge variant="destructive" className="flex-shrink-0 ml-2">
                      -{deal.discount}%
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-1 mt-2">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm">{deal.rating.toFixed(1)}</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-baseline space-x-2">
                    <span className="text-2xl text-green-600">
                      {deal.price.toFixed(2)} ₼
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400 line-through">
                      {deal.originalPrice.toFixed(2)} ₼
                    </span>
                  </div>

                  <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                    <div className="flex items-center space-x-2">
                      <Tag className="h-4 w-4" />
                      <span>{deal.store}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4" />
                      <span>{deal.region}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <TrendingDown className="h-4 w-4 text-green-600" />
                      <span className="text-green-600">
                        Save {(deal.originalPrice - deal.price).toFixed(2)} ₼
                      </span>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full" asChild>
                    <a href={deal.url} target="_blank" rel="noopener noreferrer">
                      {t('deals.viewDeal')}
                      <ExternalLink className="h-4 w-4 ml-2" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ) : deals.length === 0 && !isSearching ? (
        <Card>
          <CardContent className="text-center py-12">
            <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-300">
              No deals found. Try searching with different keywords or categories!
            </p>
          </CardContent>
        </Card>
      ) : null}

      {/* Featured Deals Section */}
      {deals.length === 0 && !isSearching && (
        <Card>
          <CardHeader>
            <CardTitle>Featured Deals Today 🔥</CardTitle>
            <CardDescription>Check out our best offers in Azerbaijan</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {mockDeals.slice(0, 6).map(deal => (
                <div key={deal.id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="destructive">-{deal.discount}%</Badge>
                    <div className="flex items-center space-x-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs">{deal.rating}</span>
                    </div>
                  </div>
                  <p className="text-sm line-clamp-2 mb-2">{deal.title}</p>
                  <p className="text-green-600">{deal.price.toFixed(2)} ₼</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 line-through">
                    {deal.originalPrice.toFixed(2)} ₼
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}