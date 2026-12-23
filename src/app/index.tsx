import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Feather } from '@expo/vector-icons';

export default function MainApp() {
  const [permission, requestPermission] = useCameraPermissions();
  const [bunkaiScore, setBunkaiScore] = useState(9999);
  const [activeTab, setActiveTab] = useState('camera');
  const [selectedFilter, setSelectedFilter] = useState('Normal');

  if (!permission) return <View />;
  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.permissionText}>कैमरा परमिशन ज़रूरी है</Text>
        <TouchableOpacity onPress={requestPermission} style={styles.permissionButton}>
          <Text style={styles.buttonText}>अनुमति दें</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} facing="back">
        {/* Top HUD */}
        <SafeAreaView style={styles.topHud}>
          <TouchableOpacity>
            <Feather name="search" size={28} color="#FF0033" />
          </TouchableOpacity>
          <View style={styles.scoreBadge}>
            <Text style={styles.scoreLabel}>BUNKAI</Text>
            <Text style={styles.scoreValue}>{bunkaiScore}</Text>
          </View>
          <TouchableOpacity>
            <Feather name="user-plus" size={28} color="#FF0033" />
          </TouchableOpacity>
        </SafeAreaView>

        {/* Filter Carousel */}
        <View style={styles.filterCarousel}>
          {['Normal', 'Aizen', 'Bankai', 'Sukuna'].map((filter) => (
            <TouchableOpacity
              key={filter}
              onPress={() => setSelectedFilter(filter)}
            >
              <View
                style={[
                  styles.filterDot,
                  selectedFilter === filter && styles.selectedFilter,
                ]}
              />
              <Text style={styles.filterLabel}>{filter}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Bottom HUD */}
        <View style={styles.bottomHud}>
          <TouchableOpacity onPress={() => setActiveTab('map')}>
            <Feather
              name="map-pin"
              size={28}
              color={activeTab === 'map' ? '#FF0033' : '#FFFFFF'}
            />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setActiveTab('chat')}>
            <Feather
              name="message-square"
              size={28}
              color={activeTab === 'chat' ? '#FF0033' : '#FFFFFF'}
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.shutterButton} />

          <TouchableOpacity onPress={() => setActiveTab('stories')}>
            <Feather
              name="disc"
              size={28}
              color={activeTab === 'stories' ? '#FF0033' : '#FFFFFF'}
            />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setActiveTab('spotlight')}>
            <Feather
              name="play-circle"
              size={28}
              color={activeTab === 'spotlight' ? '#FF0033' : '#FFFFFF'}
            />
          </TouchableOpacity>
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  camera: { flex: 1, width: '100%', justifyContent: 'space-between' },
  topHud: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 10,
    alignItems: 'center',
  },
  scoreBadge: {
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#FF0033',
    alignItems: 'center',
  },
  scoreLabel: { color: '#FF0033', fontWeight: 'bold', fontSize: 10 },
  scoreValue: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 16 },
  filterCarousel: {
    alignSelf: 'center',
    marginBottom: 100,
    alignItems: 'center',
  },
  filterDot: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#333333',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  selectedFilter: {
    borderColor: '#FF0033',
    transform: [{ scale: 1.1 }],
  },
  filterLabel: {
    color: '#FFFFFF',
    fontSize: 10,
    textAlign: 'center',
    marginTop: 4,
    textShadowColor: '#FF0033',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 6,
  },
  bottomHud: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 30,
    paddingHorizontal: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  shutterButton: {
    width: 75,
    height: 75,
    borderRadius: 37.5,
    borderWidth: 6,
    borderColor: '#FFFFFF',
    backgroundColor: 'transparent',
  },
  permissionText: { color: '#FFFFFF', textAlign: 'center', marginTop: 100 },
  permissionButton: {
    marginTop: 20,
    backgroundColor: '#FF0033',
    padding: 15,
    borderRadius: 10,
    alignSelf: 'center',
  },
  buttonText: { color: '#FFFFFF', fontWeight: 'bold' },
});

