import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Image } from 'react-native';
import { ArrowLeft, Share, Calendar } from 'lucide-react-native';
import { router, useLocalSearchParams } from 'expo-router';

export default function NoticiaScreen() {
  const { id } = useLocalSearchParams();

  // Mock news data - in a real app this would come from an API
  const newsData = {
    '1': {
      title: 'Stadio Italiano levanta la Copa de Invierno en la categoría Dorados',
      content: `Stadio Italiano se coronó campeón de la Copa de Invierno en la categoría Dorados, tras vencer 3-1 a Estadio Español en una final llena de goles. Sergio Urzúa abrió la cuenta, Christian Lois amplió la ventaja y Andrés Romero sentenció el triunfo en los minutos finales.

      Stadio Italiano se coronó campeón de la Copa de Invierno en la categoría Dorados, tras vencer 3-1 a Estadio Español en una final llena de goles. Sergio Urzúa abrió la cuenta, Christian Lois amplió la ventaja y Andrés Romero sentenció el triunfo en los minutos finales.

      El equipo dirigido por Juan Carlos Zambrano cerró así una temporada redonda, sumando este título al Campeonato de Apertura conquistado meses atrás. Con un juego sólido y una plantilla experimentada, Stadio dominó de principio a fin, dejando en claro que es el gran referente de la categoría.
      
      La campaña fue perfecta de principio a fin para Stadio Italiano. El equipo se adueñó del Grupo B con puntaje ideal, ganando sus tres partidos y dejando atrás a Bravos, Croata y Universidad Católica. En las etapas decisivas mantuvo el mismo nivel, imponiendo su jerarquía para coronarse campeón y reafirmar su dominio en la categoría.`,
      date: '15 de Enero, 2025',
      image: 'https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg',
    },
    '2': {
      title: 'Torneo de tenis de verano',
      content: `Las inscripciones para el tradicional Torneo de Tenis de Verano del Stadio Italiano ya están abiertas. Este evento anual es una de las competencias más esperadas por la comunidad tenística del club.

El torneo se realizará durante los meses de enero y febrero, aprovechando las excelentes condiciones climáticas del verano chileno. Las categorías disponibles son:

- Singles Masculino (Open, +35, +45, +55)
- Singles Femenino (Open, +35, +45)
- Dobles Masculino
- Dobles Femenino
- Dobles Mixto

Las inscripciones tienen un costo especial para socios del club y se pueden realizar en la recepción o a través de nuestra aplicación móvil. El plazo límite para inscribirse es el 20 de enero.

Los premios incluyen trofeos para los primeros tres lugares de cada categoría, además de premios especiales para el mejor jugador joven y la mejor jugadora veterana.

Las canchas han sido especialmente preparadas para el torneo, con mantenimiento profesional y nuevas redes. También contaremos con servicios de hidratación y primeros auxilios durante todos los días de competencia.

¡No te pierdas esta oportunidad única de demostrar tu talento en las canchas del Stadio Italiano!`,
      date: '12 de Enero, 2025',
      image: 'https://images.pexels.com/photos/209977/pexels-photo-209977.jpeg',
    },
    '3': {
      title: 'Nuevas instalaciones inauguradas',
      content: `El Stadio Italiano ha inaugurado oficialmente sus nuevas instalaciones deportivas y recreativas, marcando un hito importante en la historia del club. Estas mejoras representan una inversión significativa en el bienestar de nuestros socios.

Las nuevas instalaciones incluyen:

**Centro de Fitness Renovado**
- Equipos de última generación
- Sala de spinning con 20 bicicletas nuevas
- Área de entrenamiento funcional
- Zona de estiramiento y yoga

**Piscina Climatizada**
- Sistema de climatización automático
- Nuevos vestuarios familiares
- Área de descanso renovada
- Jacuzzi para relajación

**Espacios Gastronómicos**
- Ampliación del restaurante Radici
- Nueva terraza al aire libre
- Bar deportivo con pantallas HD
- Área de parrillas para eventos

**Zonas Infantiles**
- Playground completamente renovado
- Área de juegos acuáticos
- Sala de actividades para niños
- Zona de cumpleaños infantiles

La inauguración contó con la presencia de autoridades del club, socios fundadores y representantes de la comunidad italiana en Chile. Durante la ceremonia se destacó el compromiso del Stadio Italiano con la excelencia y la tradición.

Estas nuevas instalaciones están disponibles para todos los socios desde hoy mismo. Te invitamos a conocerlas y disfrutar de estos espacios diseñados pensando en tu comodidad y bienestar.`,
      date: '10 de Enero, 2025',
      image: 'https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg',
    },
    '4': {
      title: 'Evento cultural italiano',
      content: `El Stadio Italiano se viste de gala para celebrar nuestra herencia italiana con una noche especial dedicada a la música, la gastronomía y las tradiciones de la bella Italia.

**Programa del Evento:**

**19:00 - Aperitivo Italiano**
Comenzaremos la velada con un tradicional aperitivo italiano, featuring:
- Spritz Aperol y Negroni
- Selección de antipasti
- Bruschette variadas
- Quesos y embutidos italianos

**20:30 - Cena Temática**
El chef del restaurante Radici ha preparado un menú especial que incluye:
- Antipasto della casa
- Risotto ai funghi porcini
- Osso buco alla milanese
- Tiramisù casero

**22:00 - Espectáculo Musical**
Presentación del Trio Napoli, directamente desde Italia:
- Clásicos de la música italiana
- Ópera popular
- Canciones tradicionales napolitanas
- Participación del público

**Actividades Especiales:**
- Exhibición de bailes tradicionales
- Concurso de conocimiento sobre Italia
- Sorteo de viaje a Roma para dos personas
- Fotografías con vestuario típico italiano

El evento está dirigido a toda la familia y promete ser una noche inolvidable llena de alegría, buena comida y la calidez que caracteriza a la cultura italiana.

Las entradas están disponibles en recepción con descuentos especiales para socios. ¡Vieni a festeggiare con noi!`,
      date: '8 de Enero, 2025',
      image: 'https://images.pexels.com/photos/1267697/pexels-photo-1267697.jpeg',
    },
    '5': {
      title: 'Clases de natación para niños',
      content: `El Stadio Italiano anuncia la apertura de nuevos horarios para las clases de natación infantil, respondiendo a la alta demanda de nuestros socios por actividades acuáticas para sus hijos.

**Nuevos Horarios Disponibles:**

**Lunes a Viernes:**
- 15:00 - 16:00: Nivel Principiante (4-6 años)
- 16:00 - 17:00: Nivel Intermedio (7-9 años)
- 17:00 - 18:00: Nivel Avanzado (10-12 años)

**Sábados:**
- 09:00 - 10:00: Clase Familiar (padres e hijos)
- 10:00 - 11:00: Nivel Principiante
- 11:00 - 12:00: Nivel Intermedio

**Metodología de Enseñanza:**
Nuestro equipo de instructores certificados utiliza metodologías modernas y divertidas:
- Juegos acuáticos educativos
- Técnicas de flotación progresiva
- Desarrollo de confianza en el agua
- Enseñanza de estilos básicos de natación

**Beneficios del Programa:**
- Desarrollo de habilidades motoras
- Mejora de la coordinación
- Fortalecimiento del sistema cardiovascular
- Socialización con otros niños
- Diversión garantizada

**Requisitos:**
- Edad mínima: 4 años
- Certificado médico de aptitud física
- Implementos de natación incluidos
- Seguro de accidentes cubierto por el club

Las inscripciones se realizan en la recepción del club o a través de nuestra aplicación móvil. Los cupos son limitados y se asignan por orden de llegada.

¡Ayuda a tu hijo a descubrir el maravilloso mundo de la natación en las mejores instalaciones acuáticas de Santiago!`,
      date: '5 de Enero, 2025',
      image: 'https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg',
    },
  };

  const news = newsData[id as keyof typeof newsData];

  if (!news) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Noticia no encontrada</Text>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backButtonText}>Volver</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const handleShare = () => {
    console.log('Compartir noticia:', news.title);
    // Implement share functionality
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color="#1B365D" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Noticia</Text>
        <TouchableOpacity style={styles.headerButton} onPress={handleShare}>
          <Share size={24} color="#1B365D" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Image source={{ uri: news.image }} style={styles.image} />
        
        <View style={styles.articleContent}>
          <View style={styles.dateContainer}>
            <Calendar size={16} color="#666" />
            <Text style={styles.date}>{news.date}</Text>
          </View>
          
          <Text style={styles.title}>{news.title}</Text>
          
          <Text style={styles.content}>{news.content}</Text>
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
  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  headerButton: {
    padding: 8,
    backgroundColor: '#F0F4F8',
    borderRadius: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1B365D',
  },
  content: {
    flex: 1,
  },
  image: {
    width: '100%',
    height: 250,
    backgroundColor: '#F0F0F0',
  },
  articleContent: {
    padding: 20,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  date: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1B365D',
    marginBottom: 20,
    lineHeight: 32,
  },
  content: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 20,
  },
  backButton: {
    backgroundColor: '#1B365D',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});