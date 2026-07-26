import React, { useState } from 'react';
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';

/**
 * Semester Mark Calculator
 * React Native Expo App (TypeScript)
 *
 * Weights:
 * - Assignment 1: 10%
 * - Assignment 2: 10%
 * - Test 1: 20%
 * - Test 2: 20%
 * - Exam: 40%
 */

interface Marks {
  a1: string;
  a2: string;
  t1: string;
  t2: string;
  exam: string;
}

const SemesterMarkCalculator: React.FC = () => {
  const [marks, setMarks] = useState<Marks>({
    a1: '',
    a2: '',
    t1: '',
    t2: '',
    exam: '',
  });

  const [result, setResult] = useState<{
    percentage: number;
    grade: string;
    status: 'Pass' | 'Fail' | '';
  } | null>(null);

  const [errors, setErrors] = useState<Partial<Record<keyof Marks, string>>>({});

  const validate = (name: keyof Marks, value: string) => {
    if (value === '') return '';
    const num = parseFloat(value);
    if (isNaN(num)) return 'Must be a number';
    if (num < 0 || num > 100) return '0 - 100 only';
    return '';
  };

  const handleChange = (name: keyof Marks, value: string) => {
    // Only allow numbers and decimal point
    const cleanedValue = value.replace(/[^0-9.]/g, '');
    setMarks((prev) => ({ ...prev, [name]: cleanedValue }));

    const error = validate(name, cleanedValue);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const calculateMark = () => {
    const { a1, a2, t1, t2, exam } = marks;

    // Check if all fields are filled
    if (!a1 || !a2 || !t1 || !t2 || !exam) {
      alert('Please fill in all marks');
      return;
    }

    // Check for errors
    if (Object.values(errors).some(e => e !== '')) {
      alert('Please fix errors first');
      return;
    }

    const valA1 = parseFloat(a1);
    const valA2 = parseFloat(a2);
    const valT1 = parseFloat(t1);
    const valT2 = parseFloat(t2);
    const valExam = parseFloat(exam);

    const total = (valA1 * 0.1) + (valA2 * 0.1) + (valT1 * 0.2) + (valT2 * 0.2) + (valExam * 0.4);
    const finalPercentage = Math.round(total * 100) / 100;

    let grade = '';
    let status: 'Pass' | 'Fail' = 'Fail';

    if (finalPercentage >= 75) {
      grade = 'Distinction';
      status = 'Pass';
    } else if (finalPercentage >= 60) {
      grade = 'Merit';
      status = 'Pass';
    } else if (finalPercentage >= 50) {
      grade = 'Pass';
      status = 'Pass';
    } else {
      grade = 'Fail';
      status = 'Fail';
    }

    setResult({
      percentage: finalPercentage,
      grade,
      status,
    });
  };

  const reset = () => {
    setMarks({ a1: '', a2: '', t1: '', t2: '', exam: '' });
    setResult(null);
    setErrors({});
  };

  const InputField = ({ label, name }: { label: string; name: keyof Marks }) => (
    <View style={styles.inputContainer}>
      <Text style={styles.label}>{label} (Weight: {name.startsWith('a') ? '10%' : name.startsWith('t') ? '20%' : '40%'})</Text>
      <TextInput
        style={[styles.input, errors[name] ? styles.inputError : null]}
        keyboardType="numeric"
        value={marks[name]}
        onChangeText={(text) => handleChange(name, text)}
        placeholder="Enter mark (0-100)"
        placeholderTextColor="#666"
      />
      {errors[name] ? <Text style={styles.errorText}>{errors[name]}</Text> : null}
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Semester Mark Calculator</Text>

        <View style={styles.card}>
          <InputField label="Assignment 1" name="a1" />
          <InputField label="Assignment 2" name="a2" />
          <InputField label="Test 1" name="t1" />
          <InputField label="Test 2" name="t2" />
          <InputField label="Exam" name="exam" />

          <TouchableOpacity style={styles.button} onPress={calculateMark}>
            <Text style={styles.buttonText}>Calculate Result</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.resetButton} onPress={reset}>
            <Text style={styles.resetButtonText}>Reset Fields</Text>
          </TouchableOpacity>
        </View>

        {result && (
          <View style={[styles.card, styles.resultCard]}>
            <Text style={styles.resultTitle}>Calculation Result</Text>

            <View style={styles.resultRow}>
              <Text style={styles.resultLabel}>Final Mark:</Text>
              <Text style={styles.resultValue}>{result.percentage}%</Text>
            </View>

            <View style={styles.resultRow}>
              <Text style={styles.resultLabel}>Grade:</Text>
              <Text style={[styles.resultValue, { color: result.status === 'Pass' ? '#A855F7' : '#EF4444' }]}>
                {result.grade}
              </Text>
            </View>

            <View style={styles.resultRow}>
              <Text style={styles.resultLabel}>Status:</Text>
              <Text style={[styles.statusBadge, result.status === 'Pass' ? styles.passBadge : styles.failBadge]}>
                {result.status}
              </Text>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0F172A', // Very dark slate
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#F8FAFC',
    textAlign: 'center',
    marginBottom: 30,
    marginTop: 20,
  },
  card: {
    backgroundColor: '#1E293B', // Darker slate card
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
    marginBottom: 20,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    color: '#94A3B8',
    fontSize: 14,
    marginBottom: 6,
    fontWeight: '500',
  },
  input: {
    backgroundColor: '#0F172A',
    borderRadius: 8,
    padding: 12,
    color: '#F8FAFC',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  inputError: {
    borderColor: '#EF4444',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 12,
    marginTop: 4,
  },
  button: {
    backgroundColor: '#A855F7', // Purple-500
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resetButton: {
    padding: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  resetButtonText: {
    color: '#94A3B8',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
  resultCard: {
    borderColor: '#A855F7',
    borderWidth: 1,
  },
  resultTitle: {
    color: '#F8FAFC',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  resultLabel: {
    color: '#94A3B8',
    fontSize: 16,
  },
  resultValue: {
    color: '#F8FAFC',
    fontSize: 20,
    fontWeight: '700',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    overflow: 'hidden',
    fontWeight: 'bold',
    fontSize: 14,
  },
  passBadge: {
    backgroundColor: 'rgba(168, 85, 247, 0.2)',
    color: '#A855F7',
  },
  failBadge: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
    color: '#EF4444',
  },
});

export default SemesterMarkCalculator;
