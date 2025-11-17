import React, { FC } from 'react';
import { 
    View, 
    Text, 
    StyleSheet, 
    TouchableOpacity, 
    Dimensions, // Importación clave para Responsiveness
    PixelRatio, // Importación clave para Responsiveness
} from 'react-native';
import {
    useSafeAreaInsets,
} from 'react-native-safe-area-context';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

interface InspectionDataType {
    inspectionId: string;
    damageStatus: string;
    point: string;
    comment: string;
    photoIndex: number;
    photoTotal: number;
}


// --- UTILIDADES DE ESCALADO (Adaptación de Pantalla) ---
const {
    width: SCREEN_WIDTH,
} = Dimensions.get('window');

// Usamos 375 como ancho de referencia (e.g., iPhone 8/X)
const baseWidth = 375; 

// Función para escalar el tamaño de las fuentes (fontSize)
const scaleFont = (size: number) => {
    const scale = SCREEN_WIDTH / baseWidth;
    const newSize = size * scale;
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

// Función para escalar los valores de layout (padding, margin, width/height fijo)
const normalize = (size: number) => {
    const scale = SCREEN_WIDTH / baseWidth;
    return Math.round(size * scale);
};

// Definición de la dimensión de la imagen fuera de la hoja de estilos
// (Ancho de pantalla - 40px de padding horizontal total)
const IMAGE_SIZE = SCREEN_WIDTH - normalize(40); 
// ==========================================================


// --- COMPONENTE DE PANTALLA ---

const DamageEvidenceScreen: FC = () => {
    const insets = useSafeAreaInsets();

    // Datos simulados para la pantalla
    const inspectionData: InspectionDataType = {
        inspectionId: '1230',
        damageStatus: 'Daño leve',
        point: 'Lorem Ipsum',
        comment: 'Damage',
        photoIndex: 1,
        photoTotal: 5,
    };

    const handleAccept = ():void => {
        console.log('Botón Aceptar presionado');
        // Lógica para enviar o aceptar la evidencia
    };

    const handleNextPhoto = (): void => {
        console.log('Siguiente foto');
    };

    const handlePrevPhoto = (): void => {
        console.log('Foto anterior');
    };

    return (
        // El padding vertical se ajusta con insets y normalize
        <View style={[styles.container, { 
            paddingTop: insets.top + normalize(10), 
            paddingBottom: insets.bottom + normalize(10) 
        }]}>
            
            {/* 1. Título principal de la pantalla */}
            <Text style={styles.title}>Evidencias de daño</Text>

            {/* 2. Sección de Inspección y Estado */}
            <View style={styles.inspectionHeader}>
                <Text style={styles.inspectionId}>Inspección #{inspectionData.inspectionId}</Text>
                <View style={styles.damageTag}>
                    <Text style={styles.damageTagText}>{inspectionData.damageStatus}</Text>
                </View>
            </View>


            <View style={styles.detailsGrid}>
                <View style={styles.detailColumn}>
                    <Text style={styles.detailLabel}>Punto de inspección</Text>
                    <Text style={styles.detailValue} numberOfLines={2} ellipsizeMode="tail">
                        {inspectionData.point}
                    </Text>
                </View>

                <View style={styles.detailColumn}>
                    <Text style={styles.detailLabel}>Comentario</Text>
                    <Text style={styles.detailValue} numberOfLines={2} ellipsizeMode="tail">
                        {inspectionData.comment}
                    </Text>
                </View>
            </View>

            <View style={styles.photoHeader}>
                <Text style={styles.photoTitle}>Evidencia fotográfica</Text>
                <Text style={styles.photoCounter}>
                    {inspectionData.photoIndex} de {inspectionData.photoTotal}
                </Text>
            </View>

            <View style={[styles.imageCarousel, { height: IMAGE_SIZE * 0.75 }]}>

                <TouchableOpacity style={styles.arrowButton} onPress={handlePrevPhoto}>
                    {/* Icono escalado */}
                    <MaterialIcons name="arrow-back-ios-new" color="#000" size={scaleFont(24)} />
                </TouchableOpacity>

                <View style={styles.imagePlaceholder}>
                    {/* Icono escalado */}
                    <FontAwesome name="photo" color="#000" size={scaleFont(60)} />
                </View>

                <TouchableOpacity style={styles.arrowButton} onPress={handleNextPhoto}>
                    {/* Icono escalado */}
                    <MaterialIcons name="arrow-forward-ios" color="#000" size={scaleFont(24)} />
                </TouchableOpacity>
            </View>

            {/* Espaciador flexible para empujar el botón al final */}
            <View style={{ flex: 1 }} />

            {/* 6. Botón de Acción Principal */}
            <TouchableOpacity style={styles.button} onPress={handleAccept}>
                <Text style={styles.buttonText}>Aceptar</Text>
            </TouchableOpacity>
        </View>
    );
};

// Estilos de la pantalla
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        // El padding horizontal se maneja con normalize
        paddingHorizontal: normalize(20), 
    },
    title: {
        fontSize: scaleFont(22), // ESCALADO
        fontWeight: '700',
        color: '#000',
        marginBottom: normalize(24), // ESCALADO
    },
    inspectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: normalize(20), // ESCALADO
    },
    inspectionId: {
        fontSize: scaleFont(18), // ESCALADO
        fontWeight: '700',
        color: '#1a5a98', 
    },
    damageTag: {
        backgroundColor: '#fff5e6', 
        borderRadius: normalize(16), // ESCALADO
        paddingVertical: normalize(4), // ESCALADO
        paddingHorizontal: normalize(12), // ESCALADO
    },
    damageTagText: {
        fontSize: scaleFont(14), // ESCALADO
        fontWeight: 'bold',
        color: '#ff8a00', 
    },
    detailsGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: normalize(24), // ESCALADO
    },
    detailColumn: {
        flex: 1,
        marginRight: normalize(15), // ESCALADO
    },
    detailLabel: {
        fontSize: scaleFont(14), // ESCALADO
        color: 'black',
        marginBottom: normalize(4), // ESCALADO
    },
    detailValue: {
        fontSize: scaleFont(16), // ESCALADO
        fontWeight: '600',
        color: '#6c757d',
    },
    photoHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: normalize(10), // ESCALADO
        marginTop: normalize(15) // ESCALADO
    },
    photoTitle: {
        fontSize: scaleFont(16), // ESCALADO
        fontWeight: '600',
        color: '#000',
    },
    photoCounter: {
        fontSize: scaleFont(14), // ESCALADO
        color: 'black',
    },
    imageCarousel: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        // La altura se establece dinámicamente usando IMAGE_SIZE, que ya es responsivo
        marginTop: normalize(5) // ESCALADO
    },
    arrowButton: {
        padding: normalize(10), // ESCALADO
        zIndex: 1,
    },
    imagePlaceholder: {
        flex: 1,
        height: '100%',
        backgroundColor: '#f8f8f8',
        borderColor: 'black',
        borderWidth: 1,
        borderRadius: normalize(8), // ESCALADO
        justifyContent: 'center',
        alignItems: 'center',
    },
    button: {
        backgroundColor: '#1a5a98', // Color actualizado para mejor contraste y consistencia
        paddingVertical: normalize(14), // ESCALADO
        borderRadius: normalize(10), // ESCALADO
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: normalize(20), // ESCALADO
        shadowColor: '#000',
        shadowOffset: { width: 0, height: normalize(2) }, // ESCALADO
        shadowOpacity: 0.2,
        shadowRadius: normalize(3), // ESCALADO
        elevation: normalize(5), // ESCALADO
    },
    buttonText: {
        color: '#fff',
        fontSize: scaleFont(18), // ESCALADO
        fontWeight: '700',
        textTransform: 'uppercase',
    },
});

export default DamageEvidenceScreen;