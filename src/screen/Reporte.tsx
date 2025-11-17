import React, { FC } from 'react';
import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    ScrollView,
} from 'react-native';
// Asumimos que estas librerías de RN están disponibles en el proyecto
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Badge } from 'react-native-elements';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';

// --- INTERFACES DE DATOS ---

/** Define la estructura de un punto de inspección (Truck o Contenedor) */
interface ReportItem {
    id: number;
    punto: string; // Ejemplo: 'Punto de Inspección'
    nivel: 'Leve' | 'Medio' | 'Alto'; // Niveles de daño
    fotos: number; // Cantidad de fotos
}

/** Define la estructura completa del reporte */
interface ReportData {
    id: string; // Ejemplo: '#217'
    title: string; // Ejemplo: 'Seguridad CTPAT 17 Puntos'
    inspector: string; // Ejemplo: 'John Doe'
    sitio: string; // Ejemplo: 'Patio 1'
    creacion: string; // Ejemplo: '00:00:00'
    duracion: string; // Ejemplo: '00:00:00'
    truck: ReportItem[];
    contenedor: ReportItem[];
}

// DATOS DE EJEMPLO (Tipados con ReportData) ---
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

// --- INTERFACES DE PROPS PARA COMPONENTES REUTILIZABLES ---

interface SectionHeaderProps {
    title: string;
}

interface LevelBadgeProps {
    level: ReportItem['nivel'];
}

interface ReporteItemProps {
    item: ReportItem;
}

interface GeneralInfoProps {
    label: string;
    value: string;
}

// --- COMPONENTES REUTILIZABLES (Tipados) ---

const SectionHeader: FC<SectionHeaderProps> = ({ title }) => (
    <View style={styles.sectionHeader}>
        <Text style={styles.sectionHeaderText}>{title}</Text>
    </View>
);

const LevelBadge: FC<LevelBadgeProps> = ({ level }) => {
    const getStyle = () => {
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
                {/* Usamos un ícono de FontAwesome para la cámara */}
                <FontAwesome name="photo" color="#000" size={24} />
                {item.fotos > 0 && (
                    // El componente Badge de react-native-elements
                    <Badge value={item.fotos} badgeStyle={styles.photoCountBadge} />
                )}
            </View>
        </View>
    </View>
);

const GeneralInfo: FC<GeneralInfoProps> = ({ label, value }) => (
    <View style={styles.generalInfoItem}>
        <Text style={styles.generalInfoLabel}>{label}</Text>
        <Text style={styles.generalInfoValue}>{value}</Text>
    </View>
);


// --- COMPONENTE DE PANTALLA PRINCIPAL ---

export const ReporteInspeccionScreen: FC = () => {
    const insets = useSafeAreaInsets();

    const handleDownload = () => console.log('Descargar PDF');
    const handleShare = () => console.log('Compartir Reporte');
    const handleClose = () => console.log('Cerrar Modal/Pantalla');

    return (
        <View style={[styles.cardContainer, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>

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

            </ScrollView>

            {/* FOOTER CON BOTONES FIJOS */}
            <View style={[styles.footer, { paddingBottom: insets.bottom + 10 }]}>
                <TouchableOpacity style={[styles.button, styles.downloadButton]} onPress={handleDownload}>
                    {/* Usamos un ícono de AntDesign para PDF */}
                    <AntDesign name="pdffile1" color="#fff" size={28} />
                    <Text style={styles.buttonText}>Descargar</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.button, styles.shareButton]} onPress={handleShare}>
                    {/* Usamos un ícono de SimpleLineIcons para compartir */}
                    <SimpleLineIcons color="#fff" size={24} name="share" />
                    <Text style={styles.buttonText}>Compartir</Text>
                </TouchableOpacity>
            </View>

        </View>
    );
};

// --- STYLESHEET ---

const styles = StyleSheet.create({
    cardContainer: {
        width: '100%',
        maxWidth: 500,
        height: '100%',
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 8,
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 10,
    },
    title: {
        fontSize: 18,
        fontWeight: '500',
        color: '#333',
    },
    closeButton: {
        padding: 5,
    },
    iconPlaceholder: {
        fontSize: 24,
        color: '#000',
    },
    reportId: {
        fontSize: 20,
        fontWeight: '700',
        color: '#4A90E2',
        marginBottom: 20,
    },
    subTitle: {
        fontSize: 17,
        color: '#666',
        fontWeight: '600',
        marginVertical: 10,
    },
    infoSection: {
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        paddingBottom: 10,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    generalInfoItem: {
        flex: 1,
    },
    generalInfoLabel: {
        fontSize: 14,
        color: '#666',
        marginBottom: 4,
    },
    generalInfoValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    sectionHeader: {
        backgroundColor: '#114d80',
        paddingVertical: 10,
        marginTop: 15,
        marginBottom: 5,
        alignItems: 'center',
    },
    sectionHeaderText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
    itemRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    itemPunto: {
        fontSize: 15,
        color: '#333',
        flex: 1,
    },
    itemRight: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    badgeBase: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 15,
        minWidth: 55,
        alignItems: 'center',
        marginRight: 10,
    },
    badgeText: {
        fontSize: 12,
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
        padding: 5,
        borderRadius: 5,
        borderColor: '#ccc',
    },
    iconPlaceholderSmall: {
        fontSize: 18,
        color: '#4A90E2',
        marginRight: 2,
    },
    photoCount: {
        fontSize: 14,
        color: '#4A90E2',
        fontWeight: '600',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingTop: 10,
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        borderRadius: 8,
        flex: 1,
        marginHorizontal: 10,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 5,
    },
    downloadButton: {
        backgroundColor: '#0091ff',
    },
    shareButton: {
        backgroundColor: '#0091ff',
    },
    buttonIcon: {
        fontSize: 20,
        color: '#FFFFFF',
        marginRight: 8,

    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
        paddingLeft: 10 // Fixed: changed "10" (string) to 10 (number) for React Native style
    },
    photoCountBadge: {
        position: 'absolute', // Changed from relative for better positioning of the badge
        bottom: 0, // Adjusted relative position
        right: 0, // Adjusted relative position
        backgroundColor: 'red',
        color: 'white',
        fontSize: 10,
        fontWeight: 'bold',
        height: 18, // Added size for the badge
        width: 18,
        borderRadius: 9,
        justifyContent: 'center',
        alignItems: 'center',
    },
});