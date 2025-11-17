import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, SafeAreaView, Image, ActivityIndicator } from 'react-native';
import { Tv } from 'lucide-react-native';
import { NewsCard } from '@/components/NewsCard';
import { useAuth } from '@/contexts/AuthContext';

interface NewsItem {
  id: string;
  title: string;
  description: string;
  date: string;
  image: string;
}

export default function HomeScreen() {
  const { isAuthenticated } = useAuth();
  const [news, setNews] = useState<NewsItem[]>([]);
  const [visibleCount, setVisibleCount] = useState(3);
  const [loading, setLoading] = useState(true);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // Splash screen timeout
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500); // 2.5s

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Fetch news from WordPress API
    const fetchNews = async () => {
      try {
        const response = await fetch("https://www.stadioitaliano.cl/wp-json/wp/v2/posts?_embed");
        const data = await response.json();

        const mappedNews: NewsItem[] = data.map((post: any) => ({
          id: post.id.toString(),
          title: post.title.rendered,
          description: post.excerpt.rendered.replace(/<[^>]+>/g, ''), // quitar HTML
          date: new Date(post.date).toLocaleDateString('es-CL', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          }),
          image: post._embedded?.['wp:featuredmedia']?.[0]?.source_url || "https://www.stadioitaliano.cl/wp-content/uploads/2023/07/logo-stadio.png",
        }));

        setNews(mappedNews);
      } catch (error) {
        console.error("Error fetching news:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  const handleReadMore = (newsId: string) => {
    console.log('Read more for news:', newsId);
    // Aquí podrías navegar a la pantalla de detalle
  };

  const loadMoreNews = () => {
    setVisibleCount(prev => Math.min(prev + 3, news.length));
  };

  // Splash screen
  if (showSplash) {
    return (
      <View style={styles.splashContainer}>
        <Image 
          source={{ uri: "https://www.stadioitaliano.cl/wp-content/uploads/2023/11/logo.png.webp" }} 
          style={styles.splashLogo} 
          resizeMode="contain"
        />
        <Text style={styles.splashText}>Stadio Italiano</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcomeText}>
              {isAuthenticated ? '¡Bienvenido de vuelta!' : '¡Bienvenido!'}
            </Text>
            <Text style={styles.clubName}>Stadio Italiano</Text>
          </View>
          <TouchableOpacity style={styles.tvIcon}>
            <Tv size={24} color="#1B365D" />
          </TouchableOpacity>
        </View>

        {/* Logo arriba del home */}
        <View style={styles.logoContainer}>
          <Image 
            source={{ uri: "https://www.stadioitaliano.cl/wp-content/uploads/2023/07/logo-stadio.png" }} 
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* News Section */}
        <View style={styles.newsSection}>
          <Text style={styles.sectionTitle}>Noticias de Stadio</Text>

          {loading ? (
            <ActivityIndicator size="large" color="#1B365D" style={{ marginTop: 20 }} />
          ) : (
            <>
              {news.slice(0, visibleCount).map(item => (
                <NewsCard
                  key={item.id}
                  id={item.id}
                  title={item.title}
                  description={item.description}
                  date={item.date}
                  image={item.image}
                />
              ))}

              {visibleCount < news.length && (
                <TouchableOpacity style={styles.loadMoreButton} onPress={loadMoreNews}>
                  <Text style={styles.loadMoreText}>Cargar más</Text>
                </TouchableOpacity>
              )}
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
    backgroundColor: '#FFFFFF',
  },
  welcomeText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 4,
  },
  clubName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1B365D',
  },
  tvIcon: {
    padding: 8,
    backgroundColor: '#F0F4F8',
    borderRadius: 8,
  },
  logoContainer: {
    alignItems: 'center',
    marginVertical: 10,
  },
  logo: {
    width: 120,
    height: 120,
  },
  newsSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1B365D',
    marginBottom: 20,
  },
  loadMoreButton: {
    backgroundColor: '#E8F2FF',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#1B365D',
  },
  loadMoreText: {
    color: '#1B365D',
    fontSize: 16,
    fontWeight: '600',
  },
  splashContainer: {
    flex: 1,
    backgroundColor: '#1B365D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  splashLogo: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },
  splashText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});
