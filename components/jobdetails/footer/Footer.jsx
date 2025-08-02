import {
  Alert,
  Image,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, FONT, icons, SIZES } from '../../../constants';

const Footer = ({ url }) => {
  const handleApplyPress = () => {
    if (url && url !== '') {
      Linking.openURL(url).catch((err) => {
        Alert.alert('Error', 'Failed to open the job application link');
        console.error('Failed to open URL:', err);
      });
    } else {
      Alert.alert('Notice', 'No application link available for this job');
    }
  };

  const handleLikePress = () => {
    // Add your favorite/like functionality here
    Alert.alert('Added to Favorites', 'Job saved to your favorites!');
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.likeBtn}
        onPress={handleLikePress}
        activeOpacity={0.7}
      >
        <Image
          source={icons.heartOutline}
          resizeMode="contain"
          style={styles.likeBtnImage}
        />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.applyBtn}
        onPress={handleApplyPress}
        activeOpacity={0.8}
      >
        <Text style={styles.applyBtnText}>Apply for job</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.medium,
    paddingVertical: SIZES.small,
    backgroundColor: COLORS.lightWhite,
  },
  likeBtn: {
    width: 55,
    height: 55,
    borderWidth: 1,
    borderColor: '#F3F4F8',
    borderRadius: SIZES.medium,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  likeBtnImage: {
    width: '45%',
    height: '45%',
    tintColor: '#B3AEC6',
  },
  applyBtn: {
    flex: 1,
    backgroundColor: '#FE7654',
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SIZES.medium,
    borderRadius: SIZES.medium,
    shadowColor: '#FE7654',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  applyBtnText: {
    fontSize: SIZES.medium,
    color: COLORS.white,
    fontFamily: FONT.bold,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});

export default Footer;