import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function App() {
  const [crop, setCrop] = useState('');
  const [recommendation, setRecommendation] = useState('');

  const handleCheck = () => {
    if (crop === 'ሙዝ') {
      setRecommendation('ሙዝ በትኩስ አየር እና በአፈር እርጥበት የበለጠ ይሳካል።');
    } else if (crop === 'አቡካዶ') {
      setRecommendation('አቡካዶ በዝናብ በቂ እና በአፈር ውሃ የሚቆይ ቦታ ይወዳል።');
    } else {
      setRecommendation('እባኮትን ተክል ይምረጡ።');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>ኢትዮጵያ ግብርና መተግበሪያ</Text>

      <Picker
        selectedValue={crop}
        style={styles.picker}
        onValueChange={(itemValue) => setCrop(itemValue)}
      >
        <Picker.Item label="-- ተክል ይምረጡ --" value="" />
        <Picker.Item label="ሙዝ" value="ሙዝ" />
        <Picker.Item label="አቡካዶ" value="አቡካዶ" />
      </Picker>

      <Button title="መረጃ ያግኙ" onPress={handleCheck} />

      {recommendation ? (
        <Text style={styles.result}>{recommendation}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  header: { fontSize: 20, marginBottom: 20, fontWeight: 'bold' },
  picker: { height: 50, width: 250, marginBottom: 20 },
  result: { marginTop: 20, fontSize: 16, color: 'green', textAlign: 'center' },
});
