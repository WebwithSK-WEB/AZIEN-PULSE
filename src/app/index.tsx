import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  Button,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Feather } from '@expo/vector-icons';

export default function MainApp() {
  const [permission, requestPermission] = useCameraPermissions();
  const [bunkScore, setBunkScore] = useState(9999);
  const [activeTab, setActiveTab] = useState<'camera' | 'stats'>('camera');

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.permissionMessage}>
          कैमरा इस्तेमाल करने के लिए परमिशन ज़रूरी है।
        </Text>
        <Button onPress={requestPermission} title="परमिशन दें" />
      </View>
    );
  }

  const handleLogBunk = () => {
    setBunkScore((prev) => Math.max(0, prev - 50));
  };

  return (
    <SafeAreaView style={styles.container}>
      {activeTab === 'camera' ? (
        <CameraView style={styles.camera} facing="back">
          <View style={styles.topBar}>
            <Text style={styles.scoreText}>Bunk Score: {bunkScore}</Text>
          </View>

          <View style={styles.captureArea}>
            <TouchableOpacity style={styles.actionButton} onPress={handleLogBunk}>
              <Text style={styles.actionText}>Bunk Log (-50)</Text>
            </TouchableOpacity>
          </View>
        </CameraView>
      ) : (
        <View style={styles.centerContainer}>
          <Text style={styles.statsTitle}>आपका मौजूदा स्कोर</Text>
          <Text style={styles.bigScore}>{bunkScore}</Text>
          <TouchableOpacity
            style={styles.resetButton}
            onPress={() => setBunkScore(9999)}
          >
            <Text style={styles.actionText}>स्कोर रीसेट करें</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.bottomTab}>
        <TouchableOpacity
          onPress={() => setActiveTab('camera')}
          style={styles.tabButton}
        >
          <Feather
            name="camera"
            size={26}
            color={activeTab === 'camera' ? '#ffffff' : '#777777'}
          />
          <Text
            style={[
              styles.tabLabel,
              { color: activeTab === 'camera' ? '#ffffff' : '#777777' },
            ]}
          >
            Camera
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setActiveTab('stats')}
          style={styles.tabButton}
        >
          <Feather
            name="bar-chart-2"
            size={26}
            color={activeTab === 'stats' ? '#ffffff' : '#777777'}
          />
          <Text
            style={[
              styles.tabLabel,
              { color: activeTab === 'stats' ? '#ffffff' : '#777777' },
            ]}
          >
            Score
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  centerContainer: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  camera: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topBar: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  scoreText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  captureArea: {
    alignItems: 'center',
    marginBottom: 32,
  },
  actionButton: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
  },
  resetButton: {
    backgroundColor: '#16a34a',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 20,
  },
  actionText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  statsTitle: {
    color: '#cccccc',
    fontSize: 18,
  },
  bigScore: {
    color: '#ffffff',
    fontSize: 48,
    fontWeight: 'bold',
    marginTop: 8,
  },
  permissionMessage: {
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 20,
    fontSize: 16,
  },
  bottomTab: {
    height: 72,
    backgroundColor: '#141414',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#262626',
  },
  tabButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  tabLabel: {
    fontSize: 12,
    marginTop: 4,
    fontWeight: '600',
  },
});