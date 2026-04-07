import { useMemo } from 'react';
import { ActivityIndicator, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useApi } from '../../../utils/api';
import { colors } from '../../../utils/theme/colors';

type Character = {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
};

type RickAndMortyResponse = {
  results: Character[];
};

export function ResumenView() {
  const query = useMemo(() => ({ page: 1 }), []);

  const {
    data,
    loading,
    error,
    refetch,
  } = useApi<RickAndMortyResponse>({
    endpoint: '/character',
    method: 'GET',
    query,
    baseUrl: 'https://rickandmortyapi.com/api',
    immediate: true,
  });

  const characters = data?.results ?? [];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Resumen general</Text>
      <Text style={styles.text}>Ejemplo de consumo API con tu hook `useApi`.</Text>

      {loading && (
        <View style={styles.centerBox}>
          <ActivityIndicator color={colors.highlight} />
          <Text style={styles.helperText}>Cargando personajes...</Text>
        </View>
      )}

      {error && (
        <View style={styles.centerBox}>
          <Text style={styles.errorText}>No se pudo cargar la API.</Text>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={() => {
              void refetch().catch(() => undefined);
            }}
          >
            <Text style={styles.retryButtonText}>Reintentar</Text>
          </TouchableOpacity>
        </View>
      )}

      {!loading && !error && (
        <FlatList
          data={characters}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={{ uri: item.image }} style={styles.avatar} />
              <View style={styles.cardBody}>
                <Text style={styles.cardTitle}>{item.name}</Text>
                <Text style={styles.cardMeta}>{item.species}</Text>
                <Text style={styles.cardMeta}>{item.status}</Text>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: colors.background,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
  },
  text: {
    color: colors.contentText,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  centerBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    gap: 8,
  },
  helperText: {
    color: colors.textMuted,
    fontSize: 13,
  },
  errorText: {
    color: '#fca5a5',
    fontSize: 14,
    fontWeight: '600',
  },
  retryButton: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: colors.highlight,
    borderRadius: 8,
  },
  retryButtonText: {
    color: colors.textPrimary,
    fontWeight: '600',
  },
  listContent: {
    gap: 10,
    paddingBottom: 16,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  avatar: {
    width: 80,
    height: 80,
  },
  cardBody: {
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 8,
    justifyContent: 'center',
  },
  cardTitle: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 2,
  },
  cardMeta: {
    color: colors.textMuted,
    fontSize: 12,
  },
});
