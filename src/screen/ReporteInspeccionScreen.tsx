import React, { FC } from 'react'; // Importamos FC
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  PixelRatio,
  TextStyle, 
  ViewStyle, 
} from 'react-native';
import {
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AntDesign from 'react-native-vector-icons/AntDesign';
// Nota: La importación de Badge de react-native-elements se mantiene
import { Badge } from 'react-native-elements'; 
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';


// --- UTILIDADES DE ESCALADO (Tipificadas) ---
const { width: SCREEN_WIDTH } = Dimensions.get('window');
const baseWidth = 375; 


const scaleFont = (size: number): number => { // Tipificación de parámetros y retorno
    const scale = SCREEN_WIDTH / baseWidth;
    const newSize = size * scale;
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

// Función para escalar los valores de layout
const normalize = (size: number): number => { // Tipificación de parámetros y retorno
    const scale = SCREEN_WIDTH / baseWidth;
    return Math.round(size * scale);
};


// --- INTERFACES DE TIPOS ---

// 1. Tipo para los elementos de daño
type DamageLevel = 'Leve' | 'Medio' | 'Alto';

interface DamageItem {
    id: number;
    punto: string;
    nivel: DamageLevel;
    fotos: number;
}

interface ReportData {
    id: string;
    title: string;
    inspector: string;
    sitio: string;
    creacion: string;
    duracion: string;
    truck: DamageItem[];
    contenedor: DamageItem[];
}

// 3. Tipos para Props de sub-componentes
interface SectionHeaderProps {
    title: string;
}

interface LevelBadgeProps {
    level: DamageLevel;
}

interface ReporteItemProps {
    item: DamageItem;
}

interface GeneralInfoProps {
    label: string;
    value: string;
}


// ==========================================================
// --- DATOS DE EJEMPLO (Tipificados) ---
// ==========================================================
const REPORT_DATA: ReportData = {
  id: '#217',
  title: 'Seguridad CTPAT 17 Puntos',
  inspector: 'John Doe',
  sitio: 'Patio 1',
  creacion: '00:00:00',
  duracion: '00:00:00',
  truck: [
    { id: 1, punto: 'Punto de Inspección', nivel: 'Leve', fotos: 2 },
    { id: 2, punto: 'Punto de Inspección', nivel: 'Medio', fotos: 1 },
    { id: 3, punto: 'Punto de Inspección', nivel: 'Alto', fotos: 2 },
    { id: 4, punto: 'Punto de Inspección', nivel: 'Leve', fotos: 3 },
  ],
  contenedor: [
    { id: 5, punto: 'Punto de Inspección', nivel: 'Leve', fotos: 1 },
    { id: 6, punto: 'Punto de Inspección', nivel: 'Medio', fotos: 1 },
    { id: 7, punto: 'Punto de Inspección', nivel: 'Alto', fotos: 2 },
    { id: 8, punto: 'Punto de Inspección', nivel: 'Leve', fotos: 1 },
  ],
};

// ==========================================================
// --- COMPONENTES REUTILIZABLES (Tipificados) ---
// ==========================================================

const SectionHeader: FC<SectionHeaderProps> = ({ title }) => (
  <View style={styles.sectionHeader}>
    <Text style={styles.sectionHeaderText}>{title}</Text>
  </View>
);

const LevelBadge: FC<LevelBadgeProps> = ({ level }) => {
  // Tipificamos el valor de retorno para asegurar que es un estilo válido
  const getStyle = (): ViewStyle | TextStyle => {
    switch (level) {
      case 'Alto':
        return styles.badgeAlto;
      case 'Medio':
        return styles.badgeMedio;
      case 'Leve':
      default:
        return styles.badgeLeve;
    }
  };

  return (
    <View style={[styles.badgeBase, getStyle()]}>
      <Text style={styles.badgeText}>{level}</Text>
    </View>
  );
};

const ReporteItem: FC<ReporteItemProps> = ({ item }) => (
  <View style={styles.itemRow}>
    <Text style={styles.itemPunto}>{item.punto}</Text>

    <View style={styles.itemRight}>
      <LevelBadge level={item.nivel} />
      <View style={styles.photoIndicator}>
        <FontAwesome name="photo" color="#000" size={scaleFont(24)} /> 
        {item.fotos > 0 && (
          // El prop `value` puede ser number o string, lo aseguramos con `item.fotos`
          <Badge value={item.fotos} badgeStyle={styles.photoCountBadge} /> 
        )}
      </View>
    </View>
  </View>
);

// --- COMPONENTE DE PANTALLA (Tipificado) ---

const GeneralInfo: FC<GeneralInfoProps> = ({ label, value }) => (
    <View style={styles.generalInfoItem}>
      <Text style={styles.generalInfoLabel}>{label}</Text>
      <Text style={styles.generalInfoValue}>{value}</Text>
    </View>
);


const ReporteInspeccionScreen: FC = () => { // Tipificación del componente principal
  const insets = useSafeAreaInsets();

  const handleDownload = (): void => console.log('Descargar PDF');
  const handleShare = (): void => console.log('Compartir Reporte');
  const handleClose = (): void => console.log('Cerrar Modal/Pantalla');

  return (
    <View style={[
        styles.cardContainer, 
        { 
            paddingTop: insets.top + normalize(10), 
            paddingBottom: insets.bottom,
        }
    ]}>

      <ScrollView contentContainerStyle={styles.scrollContent}>

        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.title}>Reporte de daños de inspección</Text>
          <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
            <Text style={styles.iconPlaceholder}>✕</Text>
          </TouchableOpacity>
        </View>

        {/* CTPAT ID Y TITULO */}
        <Text style={styles.reportId}>{REPORT_DATA.id} {REPORT_DATA.title}</Text>

        {/* INFORMACIÓN GENERAL */}
        <View style={styles.infoSection}>
          <View style={styles.infoRow}>
            <GeneralInfo label="Inspector" value={REPORT_DATA.inspector} />
            <GeneralInfo label="Sitio" value={REPORT_DATA.sitio} />
          </View>
        </View>

        <Text style={styles.subTitle}>Información de la Inspección</Text>
        <View style={styles.infoSection}>
          <View style={styles.infoRow}>
            <GeneralInfo label="Creación" value={REPORT_DATA.creacion} />
            <GeneralInfo label="Duración" value={REPORT_DATA.duracion} />
          </View>
        </View>

        <Text style={styles.subTitle}>Información de los daños</Text>

        {/* DETALLE DE DAÑOS - TRUCK */}
        <SectionHeader title="TRUCK" />
        {REPORT_DATA.truck.map(item => (
          <ReporteItem key={item.id} item={item} />
        ))}

        {/* DETALLE DE DAÑOS - CONTENEDOR */}
        <SectionHeader title="CONTENEDOR" />
        {REPORT_DATA.contenedor.map(item => (
          <ReporteItem key={item.id} item={item} />
        ))}

        <View style={{ height: normalize(100) }} /> 

      </ScrollView>

      {/* FOOTER CON BOTONES FIJOS */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + normalize(10) }]}>
        <TouchableOpacity style={[styles.button, styles.downloadButton]} onPress={handleDownload}>
          <AntDesign name="pdffile1" color="#fff" size={scaleFont(28)} />
          <Text style={styles.buttonText}>Descargar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.shareButton]} onPress={handleShare}>
          <SimpleLineIcons color="#fff" size={scaleFont(24)} name="share" />
          <Text style={styles.buttonText}>Compartir</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

// Exportamos el componente tipificado
export default ReporteInspeccionScreen;

// ----------------------------------------------------------------------

const styles = StyleSheet.create({
  cardContainer: {
    width: '100%',
    maxWidth: normalize(500), 
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: normalize(15),
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: normalize(4) },
    shadowOpacity: 0.1,
    shadowRadius: normalize(5),
    elevation: normalize(8),
  },
  scrollContent: {
    paddingHorizontal: '5.33%',
    paddingTop: normalize(20),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: normalize(10),
  },
  title: {
    fontSize: scaleFont(18),
    fontWeight: '500',
    color: '#333',
    width: '80%', 
  },
  closeButton: {
    padding: normalize(5),
  },
  iconPlaceholder: {
    fontSize: scaleFont(24),
    color: '#000',
  },
  reportId: {
    fontSize: scaleFont(20),
    fontWeight: '700',
    color: '#4A90E2',
    marginBottom: normalize(20),
  },
  subTitle: {
    fontSize: scaleFont(17),
    color: '#666',
    fontWeight: '600',
    marginVertical: normalize(10),
  },
  infoSection: {
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: normalize(10),
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: normalize(10),
  },
  generalInfoItem: {
    flex: 1, 
  },
  generalInfoLabel: {
    fontSize: scaleFont(14),
    color: '#666',
    marginBottom: normalize(4),
  },
  generalInfoValue: {
    fontSize: scaleFont(16),
    fontWeight: 'bold',
    color: '#333',
  },
  sectionHeader: {
    backgroundColor: '#114d80',
    paddingVertical: normalize(10),
    marginTop: normalize(15),
    marginBottom: normalize(5),
    alignItems: 'center',
  },
  sectionHeaderText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: scaleFont(16),
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: normalize(12),
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  itemPunto: {
    fontSize: scaleFont(15),
    color: '#333',
    flex: 1,
  },
  itemRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badgeBase: {
    paddingHorizontal: normalize(10),
    paddingVertical: normalize(4),
    borderRadius: normalize(15),
    minWidth: normalize(55),
    alignItems: 'center',
    marginRight: normalize(10),
  },
  badgeText: {
    fontSize: scaleFont(12),
    fontWeight: 'bold',
    color: '#333',
  },
  badgeLeve: {
    backgroundColor: '#ffdc8b',
  },
  badgeMedio: {
    backgroundColor: '#ff8a51',
  },
  badgeAlto: {
    backgroundColor: '#f96a62',
  },
  photoIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: normalize(5),
    borderRadius: normalize(5),
    borderColor: '#ccc',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: normalize(10),
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingHorizontal: '2.66%',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: normalize(12),
    borderRadius: normalize(8),
    flex: 1,
    marginHorizontal: '1.33%',
    shadowOffset: { width: 0, height: normalize(2) },
    shadowOpacity: 0.2,
    shadowRadius: normalize(3),
    elevation: normalize(5),
  },
  downloadButton: {
    backgroundColor: '#0091ff',
  },
  shareButton: {
    backgroundColor: '#0091ff',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: scaleFont(16),
    fontWeight: 'bold',
    paddingLeft: normalize(10), 

  },
  photoCountBadge: {
    position: 'absolute',
    top: normalize(-15),
    right: normalize(-5),
    backgroundColor: 'red',
    minWidth: normalize(16),
    height: normalize(16),
    borderRadius: normalize(8),
  },
});