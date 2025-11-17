import React, { FC } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    FlatList,
    TouchableOpacity,
    SafeAreaView,
    Dimensions,
    PixelRatio,
    ListRenderItem, // Importado para tipificar FlatList renderItem
} from 'react-native';

import {
    useSafeAreaInsets,
} from 'react-native-safe-area-context';

import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Fontisto from 'react-native-vector-icons/Fontisto';


// ==========================================================
// --- INTERFACES DE TIPOS ---
// ==========================================================

// 1. Tipos para el conteo de daños
interface DamageCounts {
    leve: number;
    medio: number;
    alto: number;
}

// 2. Tipos para los datos de una sola inspección (para la tarjeta)
interface InspectionItem {
    id: string;
    status: 'ACTIVO' | 'INACTIVO'; 
    type: string;
    economicNumber: string;
    patio: string;
    damageCounts: DamageCounts;
}

// 3. Tipos para las Props de la tarjeta
interface InspectionCardProps {
    data: InspectionItem;
}



// --- UTILIDADES DE ESCALADO (Mantenidas) ---
const {
    width: SCREEN_WIDTH,
} = Dimensions.get('window');

const baseWidth = 375; 

// Función para escalar el tamaño de las fuentes
const scaleFont = (size: number): number => { // Tipificado
    const scale = SCREEN_WIDTH / baseWidth;
    const newSize = size * scale;
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

// Función para escalar los valores de layout VERTICAL y alturas fijas
const normalize = (size: number): number => { // Tipificado
    const scale = SCREEN_WIDTH / baseWidth;
    return Math.round(size * scale);
};


// ==========================================================
// --- Componente de Tarjeta de Inspección (TIPIFICADO) ---
// ==========================================================
const InspectionCard: FC<InspectionCardProps> = ({ data }) => {
    const { status, type, economicNumber, patio, damageCounts } = data;

    // Tipificación de los parámetros y retorno de la función
    const getStatusColor = (status: InspectionItem['status']): string => {
        return status === 'ACTIVO' ? '#A7D79F' : '#DEDEDE';
    };

    // Tipificación de los parámetros y retorno de la función
    const getStatusTextColor = (status: InspectionItem['status']): string => {
        return status === 'ACTIVO' ? '#007A00' : '#888';
    };

    return (
        <View style={styles.card}>
            {/* ... Resto del contenido de la tarjeta ... */}
            <View style={styles.cardHeader}>
                <View style={styles.titleContainer}>
                    <Ionicons name="alert-circle" color="#007bff" size={scaleFont(24)} />
                    <Text style={styles.cardTitle}>#217 Seguridad CTPAT 17 Puntos</Text>
                </View>

                <View style={styles.itemsRight}>
                    <TouchableOpacity style={styles.securityButton}>
                        <Text style={styles.securityButtonText}>SEGURIDAD</Text>
                    </TouchableOpacity>
                    <View style={[styles.statusTag, { backgroundColor: getStatusColor(status) }]}>
                        <Text style={[styles.statusText, { color: getStatusTextColor(status) }]}>
                            {status}
                        </Text>
                    </View>
                </View>
            </View>

            <View style={styles.cardDetails}>
                <Text style={styles.detailText}>
                    <Text style={styles.detailLabel}>Fecha:</Text> 00-00-0000
                </Text>
                <Text style={styles.detailText}>
                    <Text style={styles.detailLabel}>Tipo de unidad:</Text> {type}
                </Text>
                <Text style={styles.detailText}>
                    <Text style={styles.detailLabel}>Número económico:</Text> {economicNumber}
                </Text>
                <Text style={styles.detailText}>
                    <Text style={styles.detailLabel}>Patio:</Text> {patio}
                </Text>
            </View>

            <View style={styles.damageCounterRow}>
                <Text style={styles.detailLabel}>Conteo de daños:</Text>
                <Text style={styles.damageTotal}>3</Text>
                <TouchableOpacity style={[styles.damageCountTag, styles.leveTag]}>
                    <Text style={styles.damageCountText}>Leve: {damageCounts.leve}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.damageCountTag, styles.medioTag]}>
                    <Text style={styles.damageCountText}>Medio: {damageCounts.medio}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.damageCountTag, styles.altoTag]}>
                    <Text style={styles.damageCountText}>Alto: {damageCounts.alto}</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

// ==========================================================
// --- Datos de Ejemplo (TIPIFICADO) ---
// ==========================================================
// Especificamos que es un array de tipo InspectionItem
const inspectionData: InspectionItem[] = [
    { id: '1', status: 'ACTIVO', type: 'Truck - Dry', economicNumber: 'T10 - D01', patio: 'Patio 1', damageCounts: { leve: 1, medio: 1, alto: 1 } },
    { id: '2', status: 'INACTIVO', type: 'Truck - Dry', economicNumber: 'T10 - D01', patio: 'Patio 1', damageCounts: { leve: 1, medio: 1, alto: 1 } },
    { id: '3', status: 'ACTIVO', type: 'Truck - Dry', economicNumber: 'T10 - D01', patio: 'Patio 1', damageCounts: { leve: 1, medio: 1, alto: 1 } },
    { id: '4', status: 'INACTIVO', type: 'Truck - Dry', economicNumber: 'T10 - D01', patio: 'Patio 1', damageCounts: { leve: 1, medio: 1, alto: 1 } },
    { id: '5', status: 'ACTIVO', type: 'Truck - Dry', economicNumber: 'T10 - D01', patio: 'Patio 1', damageCounts: { leve: 1, medio: 1, alto: 1 } },
];

// ==========================================================
// --- Componente Principal de la Pantalla (TIPIFICADO) ---
// ==========================================================
const UnitMonitoringScreen: FC = () => { // Tipificación del componente
    const insets = useSafeAreaInsets();
    const isFilterActive: boolean = true; // Tipificación de variable local

    // Función de renderizado para FlatList, tipificada
    const renderInspectionCard: ListRenderItem<InspectionItem> = ({ item }) => (
        <InspectionCard data={item} />
    );
    
    // Función para manejar el onPress del filtro (retorno void)
    const handleFilterPress = (): void => {
        alert('Abrir modal de filtros');
    };

    return (
        <SafeAreaView style={[styles.safeArea, { paddingBottom: insets.bottom, paddingTop: insets.top }]}>
            {/* Barra de Navegación Superior */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Monitoreo de Unidades</Text>
            </View>

            <ScrollView style={styles.container}>

                <Text style={styles.filterTitle}>Daños encontrados en inspecciones</Text>

                <View style={styles.filterBar}>
                    
                    <View style={styles.paginationAndFilter}>
                        <Text style={styles.filterText}>Mostrando página 1 de n</Text>
                        <TouchableOpacity 
                            style={[
                                styles.filterButton, 
                                isFilterActive && styles.filterButtonActive 
                            ]}
                            onPress={handleFilterPress} // Usamos la función tipificada
                        >
                            <FontAwesome 
                                name="filter" 
                                color={isFilterActive ? 'white' : '#007bff'} 
                                size={scaleFont(20)} 
                            />
                            {isFilterActive && <View style={styles.filterDot} />}
                        </TouchableOpacity>
                    </View>
                    
                </View>

                {/* Lista de Tarjetas de Inspección */}
                <FlatList<InspectionItem> // Tipificación de FlatList
                    data={inspectionData}
                    renderItem={renderInspectionCard} // Usamos la función tipificada
                    keyExtractor={(item: InspectionItem) => item.id} // Tipificación de keyExtractor
                    scrollEnabled={false} 
                />
            </ScrollView>

            {/* Barra de Navegación Inferior (Tab Bar) */}
            <View style={styles.tabBar}>
                {/* Los TouchableOpacity deben tener un onPress, aunque sea vacío, para ser completos. */}
                <TouchableOpacity style={styles.tabItem} onPress={() => {}}>
                    <Entypo name="home" color="#000" size={scaleFont(24)} />
                    <Text style={styles.tabText}>Inicio</Text>
                </TouchableOpacity>
                {/* ... el resto de los botones de la barra inferior ... */}
                <TouchableOpacity style={styles.tabItem} onPress={() => {}}>
                    <FontAwesome name="search" color="#000" size={scaleFont(24)} />
                    <Text style={styles.tabText}>Inspecciones</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.tabItem} onPress={() => {}}>
                    <MaterialCommunityIcons name="truck" color="#000" size={scaleFont(24)} />
                    <Text style={styles.tabText}>Unidades</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.tabItem} onPress={() => {}}>
                    <Ionicons name="alert-circle" color="#007bff" size={scaleFont(24)} />
                    <Text style={[styles.tabText, { color: '#007bff' }]}>Daños</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.tabItem} onPress={() => {}}>
                    <Fontisto name="history" color="#000" size={scaleFont(24)} />
                    <Text style={styles.tabText}>Historial</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

// ----------------------------------------------------------------------

// --- Estilos de la Pantalla (Mantenidos) ---
const styles = StyleSheet.create({
    // ... [Tu objeto de estilos se mantiene igual]
    safeArea: {
        flex: 1,
        backgroundColor: '#f5f5f5', 
    },
    container: {
        flex: 1,
        paddingHorizontal: '2.66%',
        backgroundColor: '#f5f5f5',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#007bff', 
        paddingVertical: normalize(15),
        paddingHorizontal: '2.66%',
        height: normalize(60),
    },
    headerTitle: {
        color: 'white',
        fontSize: scaleFont(20),
        fontWeight: 'bold',
    },
    filterBar: {
        paddingHorizontal: '1.33%',
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
        borderRadius: normalize(8),
        marginVertical: normalize(5),
        padding: normalize(10),
    },
    filterTitle: {
        fontSize: scaleFont(16),
        fontWeight: 'bold',
        color: '#333',
        marginTop: normalize(10),
    },
    paginationAndFilter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
    },
    filterText: {
        fontSize: scaleFont(14),
        color: '#555',
        flexGrow: 1, 
        textAlign: 'left', 
    },
    filterButton: {
        width: normalize(38),
        height: normalize(38),
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: normalize(6),
        borderWidth: 1,
        borderColor: '#007bff',
        backgroundColor: 'white',
    },
    filterButtonActive: {
        backgroundColor: '#007bff',
    },
    filterDot: {
        position: 'absolute',
        top: normalize(2), 
        right: normalize(2), 
        width: normalize(7), 
        height: normalize(7), 
        borderRadius: normalize(3.5), 
        backgroundColor: '#ff3b30', 
    },
    card: {
        backgroundColor: 'white',
        borderRadius: normalize(8), 
        padding: normalize(15),
        marginVertical: normalize(8),
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1.41,
        elevation: 2,
        borderWidth: 1,
        borderColor: '#eee',
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: normalize(10), 
        borderWidth: 1,
        borderColor: '#114d80',
        height: normalize(70), 
        borderRadius: normalize(10), 
        padding: normalize(10) 
    },
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        width: "60%",
    },
    cardTitle: {
        fontSize: scaleFont(14),
        fontWeight: '600',
        color: '#007bff',
        marginLeft: normalize(5),
    },
    securityButton: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ccc',
        paddingVertical: normalize(5),
        paddingHorizontal: normalize(10),
        borderRadius: normalize(5), 
        marginRight: normalize(5), 
    },
    securityButtonText: {
        fontSize: scaleFont(11),
        fontWeight: 'bold',
        color: '#888',
        textAlign: "center"
    },
    statusTag: {
        paddingVertical: normalize(5), 
        paddingHorizontal: normalize(10), 
        borderRadius: normalize(5), 
        marginTop: normalize(5), 
    },
    statusText: {
        fontSize: scaleFont(11),
        fontWeight: 'bold',
        textAlign: "center"
    },
    cardDetails: {
        marginBottom: normalize(10), 
    },
    detailText: {
        fontSize: scaleFont(12), 
        marginBottom: normalize(3), 
        color: '#444',
    },
    detailLabel: {
        fontWeight: 'bold',
        color: '#222',
        fontSize: scaleFont(12), 

    },
    damageCounterRow: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
    },
    damageTotal: {
        fontWeight: 'bold',
        marginRight: normalize(10), 
        fontSize: scaleFont(12), 
    },
    damageCountTag: {
        paddingVertical: normalize(5), 
        paddingHorizontal: normalize(8), 
        borderRadius: normalize(5), 
        marginRight: normalize(5), 
    },
    damageCountText: {
        fontSize: scaleFont(11),
        fontWeight: 'bold',
        color: 'black',
    },
    leveTag: {
        backgroundColor: '#ffc43d',
    },
    medioTag: {
        backgroundColor: '#ff8126',
    },
    altoTag: {
        backgroundColor: '#f7453b',
    },
    tabBar: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: 'white',
        borderTopWidth: 1,
        borderTopColor: '#ddd',
        height: normalize(60),
    },
    tabItem: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    tabText: {
        fontSize: scaleFont(10),
        color: '#888',
        marginTop: normalize(2),
    },
    itemsRight: {
        height: "100%",
        paddingBottom: normalize(10),
    }
});

export default UnitMonitoringScreen;

