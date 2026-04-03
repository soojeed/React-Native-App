import React, { useState, useEffect } from "react";
import {
  ScrollView,
  View,
  TextInput,
  Button,
  Text,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { getData, saveData } from "../utils/storage";

export default function AddEventScreen() {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [description, setDescription] = useState("");

  const [events, setEvents] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    const data = await getData("events");
    setEvents(data || []);
  };

  const handleSave = async () => {
    if (!title || !location || !date || !time) {
      alert("Please fill all required fields");
      return;
    }

    let updatedEvents = [...events];
    const newEvent = { title, location, date, time, description };

    if (editIndex !== null) {
      updatedEvents[editIndex] = newEvent;
      alert("Event Updated!");
    } else {
      updatedEvents.push(newEvent);
      alert("Event Added!");
    }

    await saveData("events", updatedEvents);
    setEvents(updatedEvents);

    // Reset fields
    setTitle("");
    setLocation("");
    setDate("");
    setTime("");
    setDescription("");
    setEditIndex(null);
  };

  const handleEdit = (item, index) => {
    setTitle(item.title);
    setLocation(item.location);
    setDate(item.date);
    setTime(item.time);
    setDescription(item.description || "");
    setEditIndex(index);
  };

  const handleDelete = async (index) => {
    const filtered = events.filter((_, i) => i !== index);
    await saveData("events", filtered);
    setEvents(filtered);
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>📅</Text>
          </View>
          <Text style={styles.headerTitle}>
            {editIndex !== null ? "Update Event" : "Create Event"}
          </Text>
          <Text style={styles.headerSubtitle}>
            {editIndex !== null 
              ? "Edit your event details" 
              : "Add new event to your calendar"}
          </Text>
        </View>

        {/* Form Card */}
        <View style={styles.formCard}>
          <TextInput
            placeholder="Event Title"
            placeholderTextColor="#999"
            value={title}
            onChangeText={setTitle}
            style={styles.input}
          />

          <TextInput
            placeholder="Location"
            placeholderTextColor="#999"
            value={location}
            onChangeText={setLocation}
            style={styles.input}
          />

          <View style={styles.row}>
            <TextInput
              placeholder="Date (YYYY-MM-DD)"
              placeholderTextColor="#999"
              value={date}
              onChangeText={setDate}
              style={[styles.input, styles.halfInput]}
            />

            <TextInput
              placeholder="Time"
              placeholderTextColor="#999"
              value={time}
              onChangeText={setTime}
              style={[styles.input, styles.halfInput]}
            />
          </View>

          <TextInput
            placeholder="Description (optional)"
            placeholderTextColor="#999"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            style={styles.textArea}
            textAlignVertical="top"
          />

          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleSave}
          >
            <Text style={styles.saveButtonText}>
              {editIndex !== null ? "Update Event" : "Create Event"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Events List Header */}
        {events.length > 0 && (
          <View style={styles.listHeader}>
            <Text style={styles.listTitle}>Your Events</Text>
            <View style={styles.countBadge}>
              <Text style={styles.countText}>{events.length}</Text>
            </View>
          </View>
        )}

        {/* Events List */}
        <View style={styles.eventsList}>
          {events.map((item, index) => (
            <View key={index} style={styles.eventCard}>
              <View style={styles.eventHeader}>
                <View style={styles.eventIconContainer}>
                  <Text style={styles.eventIcon}>🎉</Text>
                </View>
                <View style={styles.eventInfo}>
                  <Text style={styles.eventTitle}>{item.title}</Text>
                  <Text style={styles.eventDateTime}>
                    {item.date} • {item.time}
                  </Text>
                </View>
              </View>

              <View style={styles.eventDetails}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>📍 Location:</Text>
                  <Text style={styles.detailValue}>{item.location}</Text>
                </View>
                {/* {item.description ? (
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>📝Description:</Text>
                    <Text style={styles.detailValue}>{item.description}</Text>
                  </View>
                ) : null} */}
              </View>

              <View style={styles.buttonGroup}>
                <TouchableOpacity
                  onPress={() => handleEdit(item, index)}
                  style={[styles.actionButton, styles.editButton]}
                >
                  <Text style={styles.editButtonText}>Edit</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => handleDelete(index)}
                  style={[styles.actionButton, styles.deleteButton]}
                >
                  <Text style={styles.deleteButtonText}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Empty State */}
        {events.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>📭</Text>
            <Text style={styles.emptyTitle}>No Events Yet</Text>
            <Text style={styles.emptyText}>
              Create your first event by filling out the form above
            </Text>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  scrollContainer: {
    paddingBottom: 30,
  },
  header: {
    alignItems: "center",
    paddingTop: 40,
    paddingBottom: 24,
    paddingHorizontal: 20,
    backgroundColor: "#fff",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 20,
  },
  iconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#6366f1",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    shadowColor: "#6366f1",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  icon: {
    fontSize: 35,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1f2937",
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#6b7280",
    textAlign: "center",
  },
  formCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 24,
  },
  input: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: "#f9fafb",
    color: "#1f2937",
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  halfInput: {
    flex: 1,
  },
  textArea: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: "#f9fafb",
    color: "#1f2937",
    minHeight: 100,
    marginBottom: 20,
  },
  saveButton: {
    backgroundColor: "#6366f1",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#6366f1",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  saveButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  listHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 20,
    marginBottom: 16,
  },
  listTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1f2937",
  },
  countBadge: {
    backgroundColor: "#6366f1",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  countText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  eventsList: {
    marginHorizontal: 20,
  },
  eventCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  eventHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  eventIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#f3f4f6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  eventIcon: {
    fontSize: 24,
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1f2937",
    marginBottom: 4,
  },
  eventDateTime: {
    fontSize: 12,
    color: "#6b7280",
  },
  eventDetails: {
    borderTopWidth: 1,
    borderTopColor: "#f3f4f6",
    paddingTop: 12,
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: "row",
    marginBottom: 6,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#6b7280",
    width: 85,
  },
  detailValue: {
    flex: 1,
    fontSize: 14,
    color: "#374151",
  },
  buttonGroup: {
    flexDirection: "row",
    gap: 12,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  editButton: {
    backgroundColor: "#eef2ff",
  },
  deleteButton: {
    backgroundColor: "#fef2f2",
  },
  editButtonText: {
    color: "#6366f1",
    fontWeight: "600",
    fontSize: 14,
  },
  deleteButtonText: {
    color: "#ef4444",
    fontWeight: "600",
    fontSize: 14,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
    marginHorizontal: 20,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1f2937",
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: "#9ca3af",
    textAlign: "center",
    lineHeight: 20,
  },
});