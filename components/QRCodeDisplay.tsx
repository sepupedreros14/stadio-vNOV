import React from 'react';
import { View, StyleSheet } from 'react-native';

export function QRCodeDisplay() {
  // Since we can't generate actual QR codes, we'll show a placeholder
  return (
    <View style={styles.qrContainer}>
      <View style={styles.qrCode}>
        {/* QR Code pattern simulation */}
        {Array.from({ length: 15 }, (_, row) => (
          <View key={row} style={styles.qrRow}>
            {Array.from({ length: 15 }, (_, col) => (
              <View
                key={col}
                style={[
                  styles.qrSquare,
                  { backgroundColor: Math.random() > 0.5 ? '#000' : '#FFF' }
                ]}
              />
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  qrContainer: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  qrCode: {
    width: 200,
    height: 200,
    backgroundColor: '#FFFFFF',
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  qrRow: {
    flexDirection: 'row',
    flex: 1,
  },
  qrSquare: {
    flex: 1,
    margin: 0.5,
  },
});