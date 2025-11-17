import { StatusBar, StyleSheet, useColorScheme, View, Text } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import ReporteInspeccionScreen  from "./src/screen/ReporteInspeccionScreen"
import DamageEvidenceScreen from './src/screen/DamageEvidenceScreen';
import UnitMonitoringScreen from './src/screen/UnitMonitoringScreen';

function AppContent() {


  return (

    // <ReporteInspeccionScreen></ReporteInspeccionScreen>
    // <DamageEvidenceScreen></DamageEvidenceScreen>
    <UnitMonitoringScreen></UnitMonitoringScreen>

  );
}

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        // Fondo transparente para que el Safe AreaProvider controle el fondo
        backgroundColor="transparent"
      />
      <AppContent />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  fullScreen: {
    // Esto asegura que ocupe el 100% de la pantalla para que el fondo sea visible
    flex: 1,
    backgroundColor: '#1E293B', // Fondo oscuro (slate-800)
  },
  contentContainer: {
    // Este View interno maneja el Safe Area
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  headerText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#E0F2F1',
    marginTop: 20,
    textAlign: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#94A3B8',
    marginBottom: 10,
    textAlign: 'center',
  },
  box: {
    backgroundColor: '#0F766E', // Color verde esmeralda
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  boxText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  }
});

export default App;