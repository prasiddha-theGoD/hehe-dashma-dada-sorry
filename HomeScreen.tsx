import { useRouter } from 'expo-router';
import React, { useCallback } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
  type ListRenderItem,
} from 'react-native';
import { useMovieFeed } from './useMovieData';
import type { Movie } from './types';

interface MovieCardProps {
  movie: Movie;
  onPress: (movieId: string) => void;
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <View className="flex-1 bg-[#141414]">
      <View className="hidden md:flex flex-row items-center justify-between border-b border-zinc-900 px-10 py-4">
        <Text className="text-[#E50914] text-2xl font-black">CineNepal</Text>
        <View className="flex-row items-center gap-6">
          <Text className="text-white text-sm font-semibold">Home</Text>
          <Text className="text-zinc-400 text-sm">Diary</Text>
          <Text className="text-zinc-400 text-sm">Reviews</Text>
          <Text className="text-zinc-400 text-sm">Cast</Text>
        </View>
      </View>
      {children}
      <View className="md:hidden flex-row items-center justify-around border-t border-zinc-900 bg-black px-4 py-3">
        <Text className="text-[#E50914] text-xs font-bold">Home</Text>
        <Text className="text-zinc-500 text-xs">Search</Text>
        <Text className="text-zinc-500 text-xs">Diary</Text>
        <Text className="text-zinc-500 text-xs">Profile</Text>
      </View>
    </View>
  );
}

function MovieCard({ movie, onPress }: MovieCardProps) {
  return (
    <Pressable
      onPress={() => onPress(movie.id)}
      className="mr-3 w-32 active:opacity-80 md:w-40 lg:w-48"
      accessibilityRole="button"
      accessibilityLabel={`Open ${movie.title.romanized}`}
    >
      <Image
        source={{ uri: movie.posterUrl }}
        className="h-48 w-32 rounded-md bg-zinc-900 md:h-60 md:w-40 lg:h-72 lg:w-48"
        resizeMode="cover"
      />
      <Text className="mt-2 text-sm font-semibold text-white" numberOfLines={1}>
        {movie.title.devanagari}
      </Text>
      <Text className="text-xs text-zinc-500" numberOfLines={1}>
        {movie.title.romanized}
      </Text>
      <Text className="mt-1 text-xs text-[#E50914]">
        {movie.averageRating.toFixed(1)} / 5
      </Text>
    </Pressable>
  );
}

function HeroBanner({ movie, onWatch, onLog }: { movie: Movie; onWatch: () => void; onLog: () => void }) {
  return (
    <View className="relative min-h-[520px] justify-end overflow-hidden bg-black md:min-h-[620px]">
      <Image source={{ uri: movie.backdropUrl }} className="absolute inset-0 h-full w-full opacity-70" resizeMode="cover" />
      <View className="absolute inset-0 bg-black/45" />
      <View className="px-4 pb-8 md:max-w-3xl md:px-10 md:pb-14 lg:px-16">
        <Text className="mb-3 text-xs font-bold uppercase tracking-widest text-[#E50914]">
          Featured Nepali Cinema
        </Text>
        <Text className="text-5xl font-black text-white md:text-7xl" numberOfLines={2}>
          {movie.title.devanagari}
        </Text>
        <Text className="mt-2 text-lg font-semibold uppercase text-zinc-300">
          {movie.title.romanized}
        </Text>
        <View className="mt-4 flex-row flex-wrap items-center gap-3">
          <Text className="text-sm text-zinc-300">{movie.releaseYear}</Text>
          <Text className="text-sm text-zinc-500">|</Text>
          <Text className="text-sm text-zinc-300">{movie.runtimeMinutes} min</Text>
          <Text className="text-sm text-zinc-500">|</Text>
          <Text className="text-sm text-zinc-300">{movie.maturityRating}</Text>
          <Text className="text-sm font-semibold text-[#E50914]">{movie.averageRating.toFixed(1)} stars</Text>
        </View>
        <Text className="mt-4 max-w-2xl text-base leading-6 text-zinc-200" numberOfLines={3}>
          {movie.synopsis}
        </Text>
        <View className="mt-6 flex-row gap-3">
          <Pressable onPress={onWatch} className="rounded-md bg-[#E50914] px-6 py-3 active:opacity-80">
            <Text className="font-bold text-white">Watch Now</Text>
          </Pressable>
          <Pressable onPress={onLog} className="rounded-md border border-zinc-500 bg-black/40 px-6 py-3 active:opacity-80">
            <Text className="font-bold text-white">Log</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

function MovieCarousel({
  title,
  subtitle,
  movies,
  onMoviePress,
}: {
  title: string;
  subtitle: string;
  movies: Movie[];
  onMoviePress: (movieId: string) => void;
}) {
  const renderItem: ListRenderItem<Movie> = useCallback(
    ({ item }) => <MovieCard movie={item} onPress={onMoviePress} />,
    [onMoviePress],
  );

  return (
    <View className="mb-8">
      <View className="mb-3 px-4 md:px-10 lg:px-16">
        <Text className="text-xl font-black text-white">{title}</Text>
        <Text className="text-sm text-zinc-500">{subtitle}</Text>
      </View>
      <FlatList
        data={movies}
        horizontal
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsHorizontalScrollIndicator={false}
        className="px-4 md:px-10 lg:px-16"
      />
    </View>
  );
}

export default function HomeScreen() {
  const router = useRouter();
  const { data, isLoading, isError, refetch } = useMovieFeed();

  const openMovie = useCallback(
    (movieId: string) => {
      router.push(`/movie/${movieId}`);
    },
    [router],
  );

  if (isLoading) {
    return (
      <Shell>
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator color="#E50914" />
        </View>
      </Shell>
    );
  }

  if (isError || !data) {
    return (
      <Shell>
        <View className="flex-1 items-center justify-center px-6">
          <Text className="mb-4 text-center text-lg font-bold text-white">Could not load the cinema feed.</Text>
          <Pressable onPress={() => refetch()} className="rounded-md bg-[#E50914] px-6 py-3">
            <Text className="font-bold text-white">Retry</Text>
          </Pressable>
        </View>
      </Shell>
    );
  }

  return (
    <Shell>
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <HeroBanner
          movie={data.featured}
          onWatch={() => router.push(`/movie/${data.featured.id}?autoplay=true`)}
          onLog={() => router.push(`/movie/${data.featured.id}?log=true`)}
        />
        <View className="pt-8">
          <MovieCarousel
            title="Trending in Kathmandu"
            subtitle="काठमाण्डौंमा चर्चित"
            movies={data.trendingKathmandu}
            onMoviePress={openMovie}
          />
          <MovieCarousel
            title="Global Diaspora Hits"
            subtitle="विदेशमा बस्ने नेपालीहरूका मनपर्ने फिल्म"
            movies={data.globalDiaspora}
            onMoviePress={openMovie}
          />
          <MovieCarousel
            title="Evergreen Classics"
            subtitle="सदाबहार नेपाली चलचित्र"
            movies={data.evergreenClassics}
            onMoviePress={openMovie}
          />
        </View>
      </ScrollView>
    </Shell>
  );
}
