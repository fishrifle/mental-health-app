import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import {
  Text,
  Card,
  List,
  useTheme,
  Chip,
  Divider,
} from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { RESOURCES, RESOURCE_CATEGORIES } from '@/constants/resources';
import { ResourceCategory } from '@/types';

export default function ResourcesScreen() {
  const theme = useTheme();
  const [selectedCategory, setSelectedCategory] = useState<ResourceCategory | 'all'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredResources =
    selectedCategory === 'all'
      ? RESOURCES
      : RESOURCES.filter((r) => r.category === selectedCategory);

  const getCategoryIcon = (category: ResourceCategory): string => {
    const found = RESOURCE_CATEGORIES.find((c) => c.id === category);
    return found?.icon || 'information';
  };

  const getCategoryLabel = (category: ResourceCategory): string => {
    const found = RESOURCE_CATEGORIES.find((c) => c.id === category);
    return found?.label || category;
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* Header */}
      <Text variant="headlineSmall" style={styles.header}>
        Mental Health Resources
      </Text>
      <Text
        variant="bodyMedium"
        style={[styles.subtitle, { color: theme.colors.onSurfaceVariant }]}
      >
        Learn about mental health, coping strategies, and find support.
      </Text>

      {/* Category Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryScroll}
        contentContainerStyle={styles.categoryContent}
      >
        <Chip
          selected={selectedCategory === 'all'}
          onPress={() => setSelectedCategory('all')}
          style={styles.categoryChip}
        >
          All
        </Chip>
        {RESOURCE_CATEGORIES.map((category) => (
          <Chip
            key={category.id}
            selected={selectedCategory === category.id}
            onPress={() => setSelectedCategory(category.id as ResourceCategory)}
            style={styles.categoryChip}
            icon={() => (
              <MaterialCommunityIcons
                name={category.icon as keyof typeof MaterialCommunityIcons.glyphMap}
                size={18}
                color={
                  selectedCategory === category.id
                    ? theme.colors.onSecondaryContainer
                    : theme.colors.onSurfaceVariant
                }
              />
            )}
          >
            {category.label.split(' ')[0]}
          </Chip>
        ))}
      </ScrollView>

      {/* Resources List */}
      <View style={styles.resourcesList}>
        {filteredResources.map((resource, index) => (
          <Card
            key={resource.id}
            style={styles.resourceCard}
            mode="outlined"
          >
            <List.Accordion
              title={resource.title}
              description={getCategoryLabel(resource.category)}
              expanded={expandedId === resource.id}
              onPress={() =>
                setExpandedId(expandedId === resource.id ? null : resource.id)
              }
              left={(props) => (
                <List.Icon
                  {...props}
                  icon={getCategoryIcon(resource.category)}
                  color={theme.colors.primary}
                />
              )}
              style={styles.accordion}
            >
              <View style={styles.resourceContent}>
                <Text
                  variant="bodyMedium"
                  style={{ color: theme.colors.onSurface, lineHeight: 24 }}
                >
                  {resource.content}
                </Text>
              </View>
            </List.Accordion>
          </Card>
        ))}
      </View>

      {/* Crisis Banner */}
      <Card
        style={[styles.crisisCard, { backgroundColor: theme.colors.errorContainer }]}
      >
        <Card.Content>
          <View style={styles.crisisHeader}>
            <MaterialCommunityIcons
              name="phone-alert"
              size={24}
              color={theme.colors.onErrorContainer}
            />
            <Text
              variant="titleMedium"
              style={{ color: theme.colors.onErrorContainer, marginLeft: 8 }}
            >
              Need Immediate Help?
            </Text>
          </View>
          <Text
            variant="bodyMedium"
            style={[styles.crisisText, { color: theme.colors.onErrorContainer }]}
          >
            If you're in crisis, please reach out:{'\n'}
            <Text style={{ fontWeight: 'bold' }}>988</Text> - Suicide & Crisis Lifeline{'\n'}
            <Text style={{ fontWeight: 'bold' }}>741741</Text> - Crisis Text Line (text HOME)
          </Text>
        </Card.Content>
      </Card>

      {/* Disclaimer */}
      <Text
        variant="bodySmall"
        style={[styles.disclaimer, { color: theme.colors.onSurfaceVariant }]}
      >
        This information is for educational purposes only and is not a substitute
        for professional medical advice, diagnosis, or treatment. Always seek the
        advice of a qualified health provider.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 8,
  },
  subtitle: {
    marginBottom: 16,
  },
  categoryScroll: {
    marginBottom: 16,
  },
  categoryContent: {
    gap: 8,
  },
  categoryChip: {
    marginRight: 4,
  },
  resourcesList: {
    gap: 12,
  },
  resourceCard: {
    overflow: 'hidden',
  },
  accordion: {
    paddingVertical: 0,
  },
  resourceContent: {
    padding: 16,
    paddingTop: 0,
  },
  crisisCard: {
    marginTop: 24,
  },
  crisisHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  crisisText: {
    lineHeight: 24,
  },
  disclaimer: {
    marginTop: 24,
    textAlign: 'center',
    paddingHorizontal: 16,
  },
});
