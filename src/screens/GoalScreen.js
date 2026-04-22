import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from '../styles/globalStyles';

export default function GoalScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.header}>Target Goals</Text>
        <View style={styles.resultContainer}>
          <Text style={styles.resultLabel}>Target CGPA</Text>
          <Text style={styles.resultValue}>9.50</Text>
        </View>
        <Text style={[styles.label, {marginTop: 20, textAlign: 'center'}]}>
          "Success is the sum of small efforts, repeated day in and day out."
        </Text>
      </View>

      <TouchableOpacity style={styles.btn} onPress={() => navigation.goBack()}>
        <Text style={styles.btnText}>Back to Calculator</Text>
      </TouchableOpacity>
    </View>
  );
}