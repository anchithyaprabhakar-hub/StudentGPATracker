import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { styles } from '../styles/globalStyles';

export default function HomeScreen({ navigation }) {
  const [credits, setCredits] = useState('');
  const [gradePoints, setGradePoints] = useState('');
  const [gpa, setGpa] = useState(null);

  const calculateGPA = () => {
    const c = parseFloat(credits);
    const g = parseFloat(gradePoints);

    if (!credits || !gradePoints || c <= 0) {
      Alert.alert("Input Error", "Please enter valid credits and grade points.");
      return;
    }

    // Logic: Total Grade Points divided by Total Credits
    const result = g / c;
    setGpa(result.toFixed(2));
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>GPA Tracker</Text>
      
      <View style={styles.card}>
        <Text style={styles.label}>Total Semester Credits</Text>
        <TextInput 
          style={styles.input} 
          placeholder="e.g. 20" 
          keyboardType="numeric"
          value={credits}
          onChangeText={setCredits}
        />

        <Text style={styles.label}>Total Grade Points Obtained</Text>
        <TextInput 
          style={styles.input} 
          placeholder="e.g. 180" 
          keyboardType="numeric"
          value={gradePoints}
          onChangeText={setGradePoints}
        />

        <TouchableOpacity style={styles.btn} onPress={calculateGPA}>
          <Text style={styles.btnText}>Calculate SGPA</Text>
        </TouchableOpacity>
      </View>

      {gpa && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultLabel}>Your Semester GPA is:</Text>
          <Text style={styles.resultValue}>{gpa}</Text>
        </View>
      )}
      <TouchableOpacity 
  style={[styles.btn, { marginTop: 15, backgroundColor: '#5C6BC0' }]} 
  onPress={() => navigation.navigate('Goals')}
>
  <Text style={styles.btnText}>Set Academic Goals 🎯</Text>
</TouchableOpacity>
    </ScrollView>
  );
} 