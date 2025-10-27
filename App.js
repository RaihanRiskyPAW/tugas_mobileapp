import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function App() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [newNumber, setNewNumber] = useState(true);

  const handleNumberPress = (num) => {
    if (newNumber) {
      setDisplay(String(num));
      setNewNumber(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const handleOperationPress = (op) => {
    const currentValue = parseFloat(display);
    
    if (previousValue === null) {
      setPreviousValue(currentValue);
    } else if (operation) {
      const result = calculate(previousValue, currentValue, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    }
    
    setOperation(op);
    setNewNumber(true);
  };

  const calculate = (prev, current, op) => {
    switch (op) {
      case '+':
        return prev + current;
      case '-':
        return prev - current;
      case '×':
        return prev * current;
      case '÷':
        return prev / current;
      default:
        return current;
    }
  };

  const handleEquals = () => {
    if (operation && previousValue !== null) {
      const currentValue = parseFloat(display);
      const result = calculate(previousValue, currentValue, operation);
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setNewNumber(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setNewNumber(true);
  };

  const handleDecimal = () => {
    if (newNumber) {
      setDisplay('0.');
      setNewNumber(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const Button = ({ text, onPress, style }) => (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Text style={styles.buttonText}>{text}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.displayContainer}>
        <Text style={styles.displayText}>{display}</Text>
      </View>
      
      <View style={styles.buttonContainer}>
        <View style={styles.row}>
          <Button text="C" onPress={handleClear} style={styles.functionButton} />
          <Button text="÷" onPress={() => handleOperationPress('÷')} style={styles.operatorButton} />
        </View>
        
        <View style={styles.row}>
          <Button text="7" onPress={() => handleNumberPress(7)} />
          <Button text="8" onPress={() => handleNumberPress(8)} />
          <Button text="9" onPress={() => handleNumberPress(9)} />
          <Button text="×" onPress={() => handleOperationPress('×')} style={styles.operatorButton} />
        </View>
        
        <View style={styles.row}>
          <Button text="4" onPress={() => handleNumberPress(4)} />
          <Button text="5" onPress={() => handleNumberPress(5)} />
          <Button text="6" onPress={() => handleNumberPress(6)} />
          <Button text="-" onPress={() => handleOperationPress('-')} style={styles.operatorButton} />
        </View>
        
        <View style={styles.row}>
          <Button text="1" onPress={() => handleNumberPress(1)} />
          <Button text="2" onPress={() => handleNumberPress(2)} />
          <Button text="3" onPress={() => handleNumberPress(3)} />
          <Button text="+" onPress={() => handleOperationPress('+')} style={styles.operatorButton} />
        </View>
        
        <View style={styles.row}>
          <Button text="0" onPress={() => handleNumberPress(0)} style={styles.zeroButton} />
          <Button text="." onPress={handleDecimal} />
          <Button text="=" onPress={handleEquals} style={styles.equalsButton} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e1e1e',
    justifyContent: 'flex-end',
  },
  displayContainer: {
    padding: 20,
    alignItems: 'flex-end',
    justifyContent: 'center',
    minHeight: 120,
  },
  displayText: {
    fontSize: 48,
    color: '#ffffff',
    fontWeight: '300',
  },
  buttonContainer: {
    padding: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#333333',
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 5,
  },
  buttonText: {
    fontSize: 28,
    color: '#ffffff',
    fontWeight: '400',
  },
  operatorButton: {
    backgroundColor: '#ff9500',
  },
  functionButton: {
    backgroundColor: '#a6a6a6',
  },
  equalsButton: {
    backgroundColor: '#ff9500',
  },
  zeroButton: {
    width: 170,
  },
});
