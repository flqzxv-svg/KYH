
import React, { useState } from 'react';
import {
  View, Text, ScrollView,
  TouchableOpacity, StyleSheet
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { museums } from '../data/museums';

export default function TicketsScreen() {
  const [selected, setSelected] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [ticket, setTicket] = useState(null);

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.heading}>
        Музеи и билеты
      </Text>

      <Text style={styles.subtitle}>
        Культурные путешествия по Якутии
      </Text>

      {museums.map(museum => (
        <View key={museum.id} style={styles.card}>

          <Ionicons name="business-outline"
            size={45} color="#80D4E5" />

          <Text style={styles.title}>{museum.name}</Text>

          <Text style={styles.subtitle}>{museum.city}</Text>

          <Text style={styles.text}>
            {museum.description}
          </Text>

          <Text style={styles.price}>
            {museum.price} ₽
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              setSelected(museum);
              setQuantity(1);
              setTicket(null);
            }}
          >
            <Text style={styles.buttonText}>
              Выбрать билет
            </Text>
          </TouchableOpacity>

          {selected?.id === museum.id && (
            <View style={styles.order}>

              <Text style={styles.title}>
                Количество билетов
              </Text>

              <View style={styles.row}>
                <TouchableOpacity
                  style={styles.counter}
                  onPress={() =>
                    setQuantity(Math.max(1, quantity - 1))
                  }
                >
                  <Text style={styles.title}>−</Text>
                </TouchableOpacity>

                <Text style={styles.title}>{quantity}</Text>

                <TouchableOpacity
                  style={styles.counter}
                  onPress={() =>
                    setQuantity(Math.min(20, quantity + 1))
                  }
                >
                  <Text style={styles.title}>+</Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.price}>
                Итого: {museum.price * quantity} ₽
              </Text>

              <TouchableOpacity
                style={styles.button}
                onPress={() => {
                  setTicket({
                    name: museum.name,
                    quantity,
                    total: museum.price * quantity,
                    number: 'DEMO-' + Date.now(),
                  });
                  setSelected(null);
                }}
              >
                <Text style={styles.buttonText}>
                  Оформить демо-билет
                </Text>
              </TouchableOpacity>

            </View>
          )}

        </View>
      ))}

      {ticket && (
        <View style={styles.card}>
          <Ionicons name="ticket-outline"
            size={60} color="#80D4E5" />

          <Text style={styles.title}>
            Демонстрационный билет
          </Text>

          <Text style={styles.text}>{ticket.name}</Text>

          <Text style={styles.text}>
            Количество: {ticket.quantity}
          </Text>

          <Text style={styles.text}>
            Сумма: {ticket.total} ₽
          </Text>

          <Text style={styles.subtitle}>
            {ticket.number}
          </Text>

          <Text style={styles.subtitle}>
            Не является действительным входным билетом.
            Оплата не производилась.
          </Text>
        </View>
      )}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#071B2C',
    padding: 18,
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#9CCEDB',
    fontSize: 14,
    marginVertical: 8,
  },
  card: {
    backgroundColor: '#103B50',
    borderRadius: 22,
    padding: 18,
    marginBottom: 16,
    gap: 10,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  text: {
    color: '#D5EFF5',
    fontSize: 15,
  },
  price: {
    color: '#80D4E5',
    fontSize: 25,
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#80D4E5',
    padding: 15,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#071B2C',
    fontSize: 16,
    fontWeight: 'bold',
  },
  order: {
    gap: 15,
    paddingTop: 15,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 25,
  },
  counter: {
    backgroundColor: '#176B87',
    padding: 12,
    borderRadius: 12,
  },
});
