import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, Dimensions, Image } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, interpolate, interpolateColor, useDerivedValue } from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { Icon } from './IconSet';
import { colors } from '@/types/colors';
import { useSwipeController } from '@/contexts/SwipeControllerContext';

const { width } = Dimensions.get('window');

export function CustomFooter() {
  const { like, refuse, progressX, subscribe } = useSwipeController();
  const router = useRouter();
  
  console.log('CustomFooter rendered, progressX:', progressX); // Debug log
  
  // Animation values
  const heartScale = useSharedValue(1);
  const trashScale = useSharedValue(1);
  const rightActivation = useSharedValue(0);
  const leftActivation = useSharedValue(0);
  
  // React to swipe progress via subscription
  useEffect(() => {
    console.log('Setting up subscription...'); // Debug log
    const unsubscribe = subscribe(() => {
      const x = progressX;
      console.log('Subscription callback triggered, progressX:', x); // Debug log
      if (x > 0) {
        const t = Math.min(1, x / 120);
        console.log('Right swipe activation:', t); // Debug log
        rightActivation.value = t;
        leftActivation.value = 0;
        heartScale.value = withSpring(1 + 0.8 * t, { damping: 15, stiffness: 150 });
        trashScale.value = withSpring(1, { damping: 15, stiffness: 150 });
      } else if (x < 0) {
        const t = Math.min(1, Math.abs(x) / 120);
        console.log('Left swipe activation:', t); // Debug log
        leftActivation.value = t;
        rightActivation.value = 0;
        trashScale.value = withSpring(1 + 0.8 * t, { damping: 15, stiffness: 150 });
        heartScale.value = withSpring(1, { damping: 15, stiffness: 150 });
      } else {
        rightActivation.value = 0;
        leftActivation.value = 0;
        heartScale.value = withSpring(1, { damping: 15, stiffness: 150 });
        trashScale.value = withSpring(1, { damping: 15, stiffness: 150 });
      }
    });
    return unsubscribe;
  }, [subscribe, progressX]);
  
  // Animated styles
  const heartAnimatedStyle = useAnimatedStyle(() => {
    const scale = heartScale.value;
    const activation = rightActivation.value;
    console.log('Heart animated style - scale:', scale, 'activation:', activation); // Debug log
    return {
      transform: [{ scale }],
      backgroundColor: interpolateColor(
        activation,
        [0, 1],
        ['rgba(255,255,255,0.92)', 'rgba(34,197,94,0.8)'] // white to green-500
      ),
    };
  });
  
  const trashAnimatedStyle = useAnimatedStyle(() => {
    const scale = trashScale.value;
    const activation = leftActivation.value;
    console.log('Trash animated style - scale:', scale, 'activation:', activation); // Debug log
    return {
      transform: [{ scale }],
      backgroundColor: interpolateColor(
        activation,
        [0, 1],
        ['rgba(255,255,255,0.92)', 'rgba(239,68,68,0.8)'] // white to red-500
      ),
    };
  });

  // Contact actions
  const handleCall = () => {
    Linking.openURL('tel:+81-3-1234-5678');
  };
  const handleSMS = () => {
    Linking.openURL('sms:+81-3-1234-5678');
  };
  // Swipe actions
  const handleLike = () => {
    router.push('/chosen');
  };
  const handleRefuse = () => {
    router.push('/refused');
  };

  return (
    <View style={styles.footerWrapper}>
      {/* Floating Swipe Icons (above footer, closer to card) */}
      <Animated.View style={[styles.leftCircle, trashAnimatedStyle]}>
        <TouchableOpacity
          style={styles.fullTouchable}
          onPress={handleRefuse}
          activeOpacity={0.7}
          accessibilityLabel="Swipe left to refuse"
        >
          <View style={styles.circleContentRight}>
            <Icon name="trash-2" size={28} color="#374151" />
          </View>
        </TouchableOpacity>
      </Animated.View>
      <Animated.View style={[styles.rightCircle, heartAnimatedStyle]}>
        <TouchableOpacity
          style={styles.fullTouchable}
          onPress={handleLike}
          activeOpacity={0.7}
          accessibilityLabel="Swipe right to like"
        >
          <View style={styles.circleContentLeft}>
            <Icon name="heart" size={28} color="#374151" />
          </View>
        </TouchableOpacity>
      </Animated.View>

      {/* Footer Base */}
      <View style={styles.footerBase} pointerEvents="box-none">
        {/* Single Row (to match image) */}
        <View style={styles.iconStrip}>
          {/* Left small round (interactive) */}
          <TouchableOpacity style={styles.smallRoundNoBg} onPress={() => router.push('/offers')} activeOpacity={0.8}>
            <Image
              source={require('../assets/images/icon/thumb.png')}
              style={{ width: 48, height: 48 }}
              resizeMode="contain"
            />
          </TouchableOpacity>

          {/* Center contact tile with phone + mail */}
          <View style={styles.contactTile}>
            <TouchableOpacity style={styles.tileHalf} onPress={handleCall} activeOpacity={0.8}>
              <Icon name="phone" size={22} color={colors.white} />
            </TouchableOpacity>
            <View style={styles.tileDivider} />
            <TouchableOpacity style={styles.tileHalf} onPress={handleSMS} activeOpacity={0.8}>
              <Icon name="mail" size={22} color={colors.warning} />
            </TouchableOpacity>
          </View>

          {/* Right small document -> navigate to applications */}
          <TouchableOpacity style={styles.docWithHeartSmall} onPress={() => router.push('/applications')} activeOpacity={0.8}>
            <Image
              source={require('../assets/images/icon/wishlist.png')}
              style={{ width: 48, height: 48 }}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const HALF_CIRCLE_SIZE = 120; // +50% size increase
const FOOTER_HEIGHT = 88;

const styles = StyleSheet.create({
  footerWrapper: {
    position: 'relative',
    width: '100%',
    height: FOOTER_HEIGHT,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  footerBase: {
    width: '100%',
    height: FOOTER_HEIGHT,
    backgroundColor: '#C79E6B', // to approximate the image's brownish footer
    borderTopWidth: 0,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 20,
  },
  // Floating circles
  leftCircle: {
    position: 'absolute',
    left: -96, // so 40% is visible (180 * 0.4 = 72px visible, 180 - 72 = 108px hidden)
    bottom: 0, // footer burchagida joylashsin
    width: 180, // radius * 2 (smaller size)
    height: 180, // radius * 2 (smaller size)
    borderRadius: 90, // radius (smaller)
    backgroundColor: 'rgba(255,255,255,0.92)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 30,
    elevation: 10,
  },
  rightCircle: {
    position: 'absolute',
    right: -96, // so 47% is visible (same as left circle)
    bottom: 0, // footer burchagida joylashsin
    width: 180, // radius * 2 (same size as left circle)
    height: 180, // radius * 2 (same size as left circle)
    borderRadius: 90, // radius (same as left circle)
    backgroundColor: 'rgba(255,255,255,0.92)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 30,
    elevation: 10,
  },
  circleContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleContentRight: {
    position: 'absolute',
    right: 50,
    top: '35%',
    marginTop: -14, // half of icon height to center vertically
  },
  circleContentLeft: {
    position: 'absolute',
    left: 50,
    top: '35%',
    marginTop: -14, // half of icon height to center vertically
  },
  halfCircleContentRight: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingRight: 18,
  },
  // Action row
  // New single row strip
  iconStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: width - 40,
  },
  smallRound: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#9BD2E8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallRoundNoBg: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#9BD2E8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  // removed badge layers
  contactTile: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3D6E97',
    borderRadius: 8,
    paddingHorizontal: 8,
    height: 44,
    width: 170,
  },
  tileHalf: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  tileDivider: {
    width: 2,
    height: '70%',
    backgroundColor: '#6FA1C7',
    borderRadius: 1,
  },
  docWithHeart: {
    width: 44,
    height: 44,
    borderRadius: 8,
    backgroundColor: '#9BD2E8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  docWithHeartSmall: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // removed heart badge style
  fullTouchable: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
}); 