import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Picker, SafeAreaView } from 'react-native'; // Added Picker and SafeAreaView
import { useState, useEffect } from 'react';

// List of timezones
const timezones = [
  { label: 'Local Time', value: 'local' },
  { label: 'New York, USA', value: 'America/New_York' },
  { label: 'Los Angeles, USA', value: 'America/Los_Angeles' },
  { label: 'Chicago, USA', value: 'America/Chicago' },
  { label: 'Mexico City, Mexico', value: 'America/Mexico_City' },
  { label: 'São Paulo, Brazil', value: 'America/Sao_Paulo' },
  { label: 'London, UK', value: 'Europe/London' },
  { label: 'Paris, France', value: 'Europe/Paris' },
  { label: 'Berlin, Germany', value: 'Europe/Berlin' },
  { label: 'Moscow, Russia', value: 'Europe/Moscow' },
  { label: 'Dubai, UAE', value: 'Asia/Dubai' },
  { label: 'Mumbai, India', value: 'Asia/Kolkata' },
  { label: 'Singapore', value: 'Asia/Singapore' },
  { label: 'Hong Kong', value: 'Asia/Hong_Kong' },
  { label: 'Beijing, China', value: 'Asia/Shanghai' },
  { label: 'Tokyo, Japan', value: 'Asia/Tokyo' },
  { label: 'Sydney, Australia', value: 'Australia/Sydney' },
  { label: 'Auckland, New Zealand', value: 'Pacific/Auckland' },
];

export default function App() {
  const [selectedTimezone, setSelectedTimezone] = useState(timezones[0].value);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      updateTime();
    }, 1000);

    // Initial call to set time immediately
    updateTime();

    return () => clearInterval(timer);
  }, [selectedTimezone]); // Re-run effect if timezone changes

  const updateTime = () => {
    const now = new Date();
    let formattedTime = '';

    if (selectedTimezone === 'local') {
      let hours = now.getHours();
      const minutes = now.getMinutes();
      const seconds = now.getSeconds();
      let ampm = 'AM';

      if (hours > 12) {
        hours -= 12;
        ampm = 'PM';
      } else if (hours === 0) {
        hours = 12;
      } else if (hours === 12) {
        ampm = 'PM';
      }

      const formattedHours = hours < 10 ? `0${hours}` : hours;
      const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;
      const formattedSeconds = seconds < 10 ? `0${seconds}` : seconds;

      formattedTime = `${formattedHours}:${formattedMinutes}:${formattedSeconds} ${ampm}`;
    } else {
      formattedTime = now.toLocaleString('en-US', {
        timeZone: selectedTimezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
    }
    setCurrentTime(formattedTime);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>World Clock</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={selectedTimezone}
          style={styles.picker}
          onValueChange={(itemValue) => setSelectedTimezone(itemValue)}
        >
          {timezones.map((tz) => (
            <Picker.Item key={tz.value} label={tz.label} value={tz.value} />
          ))}
        </Picker>
      </View>
      <Text style={styles.clockText}>{currentTime}</Text>
      <StatusBar style="light" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#282c34',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#abb2bf',
    marginTop: 0, // Ensure no space at the very top
    marginBottom: 10, // Reduced space between title and picker
  },
  pickerContainer: {
    width: '80%',
    backgroundColor: '#3d4450',
    borderRadius: 8,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#61dafb',
  },
  picker: {
    color: '#000000', // Changed to dark font color
    height: 50,
    width: '100%',
  },
  clockText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#61dafb',
    fontFamily: 'monospace',
  },
});
