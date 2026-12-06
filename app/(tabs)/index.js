
// import React, { useState } from 'react';

// import {
//   View,
//   Text,
//   TouchableOpacity,
//   Image,
//   ImageBackground,
//   ScrollView
// } from 'react-native';

// import { useRouter } from 'expo-router';
// import { Ionicons } from '@expo/vector-icons';

// import {
//   Screen,
//   FadeIn,
//   Avatar,
//   SearchBox,
//   Heading,
//   SectionLink,
//   PrimaryButton,
//   ChipButton
// } from '../../components/UI';

// import { COLORS } from '../../constants/theme';
// import { skills } from '../../constants/data';

// const ACTIVE = [2, 3, 5, 8, 9, 12, 15, 17, 19, 22, 23];
// const MILESTONE = [10, 16, 26];

// const RANK = [
//   { name: 'Areeba Khan', initials: 'AK', stars: 934, hours: '84h' },
//   { name: 'Hamza Ali', initials: 'HA', stars: 802, hours: '76h' },
//   { name: 'Noor Fatima', initials: 'NF', stars: 789, hours: '52h' },
//   { name: 'Maneeha Tariq (Me)', initials: 'MT', stars: 602, hours: '42h', me: true },
// ];

// const TERRACOTTA = '#B8755D';
// const CREAM = '#F7F0E9';
// const DARK = '#392C28';
// const MUTED = '#95847B';

// const Card = ({ children, style }) => (
//   <View
//     style={[
//       {
//         backgroundColor: COLORS.white,
//         borderRadius: 20,
//         padding: 16,
//         marginBottom: 14,
//         borderWidth: 1,
//         borderColor: '#EFE5DC',
//       },
//       style
//     ]}
//   >
//     {children}
//   </View>
// );

// // Individual skill image card
// const DiscoverSkillCard = ({ item, onPress }) => (
//   <TouchableOpacity
//     activeOpacity={0.88}
//     onPress={onPress}
//     style={{
//       width: 265,
//       backgroundColor: '#FFFFFF',
//       borderRadius: 21,
//       overflow: 'hidden',
//       borderWidth: 1,
//       borderColor: '#EFE5DC',
//       marginRight: 14,
//       elevation: 3,
//       shadowColor: '#604333',
//       shadowOffset: { width: 0, height: 4 },
//       shadowOpacity: 0.09,
//       shadowRadius: 9,
//     }}
//   >
//     <View style={{ height: 155 }}>
//       <Image
//         source={{ uri: item.image }}
//         style={{
//           width: '100%',
//           height: '100%',
//         }}
//         resizeMode="cover"
//       />

//       <View
//         style={{
//           position: 'absolute',
//           top: 12,
//           left: 12,
//           backgroundColor: '#FFFFFF',
//           paddingHorizontal: 12,
//           paddingVertical: 7,
//           borderRadius: 20,
//         }}
//       >
//         <Text style={{
//           color: TERRACOTTA,
//           fontSize: 10,
//           fontWeight: '800'
//         }}>
//           {item.tag}
//         </Text>
//       </View>

//       <View
//         style={{
//           position: 'absolute',
//           bottom: 11,
//           right: 12,
//           backgroundColor: 'rgba(255,255,255,0.94)',
//           paddingHorizontal: 9,
//           paddingVertical: 6,
//           borderRadius: 12,
//           flexDirection: 'row',
//           alignItems: 'center',
//         }}
//       >
//         <Ionicons name="star" size={12} color="#D69A45" />
//         <Text style={{
//           color: DARK,
//           fontSize: 11,
//           fontWeight: '800',
//           marginLeft: 4
//         }}>
//           {item.rating}
//         </Text>
//       </View>
//     </View>

//     <View style={{ padding: 15 }}>
//       <Text style={{
//         fontSize: 17,
//         fontWeight: '900',
//         color: DARK,
//       }}>
//         {item.title}
//       </Text>

//       <Text style={{
//         fontSize: 11,
//         color: MUTED,
//         marginTop: 5,
//       }}>
//         {item.category} · {item.level}
//       </Text>

//       <View style={{
//         height: 1,
//         backgroundColor: '#F0E7DF',
//         marginVertical: 13,
//       }} />

//       <View style={{
//         flexDirection: 'row',
//         alignItems: 'center',
//         justifyContent: 'space-between',
//       }}>
//         <View style={{
//           flexDirection: 'row',
//           alignItems: 'center',
//           gap: 8,
//           flex: 1,
//         }}>
//           <Avatar
//             initials={item.initials}
//             size={32}
//             color={item.color}
//           />

//           <View style={{ flex: 1 }}>
//             <Text style={{
//               color: DARK,
//               fontSize: 11,
//               fontWeight: '800'
//             }}>
//               {item.owner}
//             </Text>

//             <Text style={{
//               color: MUTED,
//               fontSize: 9,
//               marginTop: 2
//             }}>
//               Skill mentor
//             </Text>
//           </View>
//         </View>

//         <Ionicons
//           name="arrow-up-right-circle"
//           size={25}
//           color={TERRACOTTA}
//         />
//       </View>
//     </View>
//   </TouchableOpacity>
// );

// export default function Home() {
//   const router = useRouter();
//   const [follow, setFollow] = useState({});

//   const cells = [
//     ...Array(2).fill(null),
//     ...Array.from({ length: 31 }, (_, i) => i + 1)
//   ];

//   return (
//     <Screen>

//       {/* WELCOME HEADER */}

//       <FadeIn>
//         <View style={{
//           flexDirection: 'row',
//           alignItems: 'center',
//           marginBottom: 20
//         }}>
//           <TouchableOpacity
//             onPress={() => router.push('/(tabs)/profile')}
//           >
//             <Avatar initials="MT" size={46} />
//           </TouchableOpacity>

//           <View style={{ flex: 1, marginLeft: 12 }}>
//             <Text style={{
//               color: MUTED,
//               fontSize: 12
//             }}>
//               Welcome back
//             </Text>

//             <Text style={{
//               color: DARK,
//               fontSize: 20,
//               fontWeight: '900'
//             }}>
//               Maneeha Tariq
//             </Text>
//           </View>

//           <TouchableOpacity
//             onPress={() => router.push('/notifications')}
//             style={{
//               width: 44,
//               height: 44,
//               borderRadius: 22,
//               backgroundColor: TERRACOTTA,
//               alignItems: 'center',
//               justifyContent: 'center'
//             }}
//           >
//             <Ionicons
//               name="notifications"
//               size={19}
//               color="#FFFFFF"
//             />

//             <View style={{
//               position: 'absolute',
//               top: 10,
//               right: 11,
//               width: 8,
//               height: 8,
//               borderRadius: 4,
//               backgroundColor: '#F5C27D',
//               borderWidth: 1,
//               borderColor: '#FFFFFF'
//             }} />
//           </TouchableOpacity>
//         </View>
//       </FadeIn>

//       {/* HERO IMAGE */}

//       <FadeIn delay={60}>
//         <ImageBackground
//           source={{
//             uri: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&auto=format&fit=crop&q=90'
//           }}
//           resizeMode="cover"
//           imageStyle={{ borderRadius: 24 }}
//           style={{
//             height: 245,
//             borderRadius: 24,
//             overflow: 'hidden',
//             justifyContent: 'flex-end',
//             marginBottom: 20,
//           }}
//         >
//           <View style={{
//             position: 'absolute',
//             top: 0,
//             bottom: 0,
//             left: 0,
//             right: 0,
//             backgroundColor: 'rgba(42,29,23,0.60)'
//           }} />

//           <View style={{ padding: 19 }}>
//             <Text style={{
//               color: '#F8DCCB',
//               fontSize: 10,
//               fontWeight: '900',
//               letterSpacing: 1.5,
//               marginBottom: 10
//             }}>
//               ✦ LEARN • SHARE • GROW
//             </Text>

//             <Text style={{
//               color: '#FFFFFF',
//               fontSize: 25,
//               fontWeight: '900',
//               lineHeight: 32
//             }}>
//               Skills Grow Better
//               {'\n'}Together.
//             </Text>

//             <Text style={{
//               color: '#F4E9E1',
//               fontSize: 12,
//               lineHeight: 19,
//               marginTop: 8,
//               maxWidth: 255
//             }}>
//               Share your knowledge, discover new talents
//               and connect with amazing people.
//             </Text>

//             <TouchableOpacity
//               onPress={() => router.push('/(tabs)/explore')}
//               style={{
//                 backgroundColor: TERRACOTTA,
//                 alignSelf: 'flex-start',
//                 paddingHorizontal: 17,
//                 paddingVertical: 11,
//                 borderRadius: 12,
//                 marginTop: 14,
//                 flexDirection: 'row',
//                 alignItems: 'center',
//                 gap: 7
//               }}
//             >
//               <Text style={{
//                 color: '#FFFFFF',
//                 fontWeight: '800',
//                 fontSize: 12
//               }}>
//                 Explore Skills
//               </Text>

//               <Ionicons
//                 name="arrow-forward"
//                 size={14}
//                 color="#FFFFFF"
//               />
//             </TouchableOpacity>
//           </View>
//         </ImageBackground>
//       </FadeIn>

//       {/* SEARCH */}

//       <FadeIn delay={90}>
//         <SearchBox />
//       </FadeIn>

//       {/* LEARNING OVERVIEW */}

//       <FadeIn delay={100}>
//         <Card>
//           <View style={{
//             flexDirection: 'row',
//             justifyContent: 'space-between',
//             alignItems: 'center'
//           }}>
//             <Text style={{
//               color: DARK,
//               fontSize: 16,
//               fontWeight: '900'
//             }}>
//               Learning overview
//             </Text>

//             <ChipButton label="This month ▾" />
//           </View>

//           <View style={{
//             flexDirection: 'row',
//             marginTop: 16
//           }}>
//             {[
//               ['42.5', 'Learning hours'],
//               ['602', 'Progress score'],
//               ['12', 'Skills shared']
//             ].map(([n, l]) => (
//               <View key={l} style={{ flex: 1 }}>
//                 <Text style={{
//                   color: DARK,
//                   fontSize: 24,
//                   fontWeight: '900'
//                 }}>
//                   {n}
//                 </Text>

//                 <Text style={{
//                   color: MUTED,
//                   fontSize: 10
//                 }}>
//                   {l}
//                 </Text>
//               </View>
//             ))}
//           </View>

//           <View style={{
//             flexDirection: 'row',
//             marginTop: 16,
//             height: 8,
//             borderRadius: 4,
//             overflow: 'hidden',
//             backgroundColor: '#F0E5DC'
//           }}>
//             <View style={{
//               flex: 68,
//               backgroundColor: TERRACOTTA
//             }} />

//             <View style={{
//               flex: 22,
//               backgroundColor: '#D8B59D'
//             }} />
//           </View>

//           <Text style={{
//             color: MUTED,
//             fontSize: 11,
//             marginTop: 8
//           }}>
//             68% teaching · 22% learning · 10% projects
//           </Text>
//         </Card>
//       </FadeIn>

//       {/* LEARNING ACTIVITY CALENDAR */}

//       <FadeIn delay={140}>
//         <View style={{
//           backgroundColor: '#63483D',
//           borderRadius: 20,
//           padding: 16,
//           marginBottom: 14
//         }}>
//           <View style={{
//             flexDirection: 'row',
//             justifyContent: 'space-between',
//             alignItems: 'center',
//             marginBottom: 12
//           }}>
//             <Text style={{
//               color: '#FFFFFF',
//               fontSize: 16,
//               fontWeight: '900'
//             }}>
//               Learning activity
//             </Text>

//             <Text style={{
//               color: '#E9CBB8',
//               fontSize: 12
//             }}>
//               December 2026
//             </Text>
//           </View>

//           <View style={{
//             flexDirection: 'row',
//             marginBottom: 6
//           }}>
//             {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
//               <Text
//                 key={i}
//                 style={{
//                   flex: 1,
//                   textAlign: 'center',
//                   color: '#E9CBB8',
//                   fontSize: 10
//                 }}
//               >
//                 {d}
//               </Text>
//             ))}
//           </View>

//           <View style={{
//             flexDirection: 'row',
//             flexWrap: 'wrap'
//           }}>
//             {cells.map((d, i) => {
//               const on = ACTIVE.includes(d);
//               const ms = MILESTONE.includes(d);

//               return (
//                 <View
//                   key={i}
//                   style={{
//                     width: '14.285%',
//                     padding: 2
//                   }}
//                 >
//                   {d ? (
//                     <View style={{
//                       aspectRatio: 1,
//                       borderRadius: 9,
//                       alignItems: 'center',
//                       justifyContent: 'center',
//                       backgroundColor: on
//                         ? '#FFFFFF'
//                         : ms
//                           ? '#D49A7C'
//                           : 'rgba(255,255,255,0.12)',
//                       borderWidth: ms ? 1.5 : 0,
//                       borderColor: '#FFFFFF'
//                     }}>
//                       <Text style={{
//                         fontSize: 11,
//                         fontWeight: '700',
//                         color: on ? DARK : '#FFFFFF'
//                       }}>
//                         {d}
//                       </Text>
//                     </View>
//                   ) : null}
//                 </View>
//               );
//             })}
//           </View>

//           <View style={{
//             flexDirection: 'row',
//             gap: 18,
//             marginTop: 10
//           }}>
//             <Text style={{
//               color: '#FFFFFF',
//               fontSize: 12
//             }}>
//               <Text style={{
//                 fontWeight: '900',
//                 fontSize: 16
//               }}>
//                 {ACTIVE.length}{' '}
//               </Text>
//               Regular activity
//             </Text>

//             <Text style={{
//               color: '#FFFFFF',
//               fontSize: 12
//             }}>
//               <Text style={{
//                 fontWeight: '900',
//                 fontSize: 16
//               }}>
//                 {MILESTONE.length}{' '}
//               </Text>
//               Key milestones
//             </Text>
//           </View>
//         </View>
//       </FadeIn>

//       {/* COMMUNITY RANKING */}

//       <FadeIn delay={180}>
//         <Card>
//           <View style={{
//             flexDirection: 'row',
//             justifyContent: 'space-between',
//             alignItems: 'center',
//             marginBottom: 10
//           }}>
//             <Text style={{
//               color: DARK,
//               fontSize: 16,
//               fontWeight: '900'
//             }}>
//               Community rank
//             </Text>

//             <SectionLink
//               label="View all"
//               onPress={() => router.push('/(tabs)/explore')}
//             />
//           </View>

//           {RANK.map(r => (
//             <TouchableOpacity
//               key={r.name}
//               activeOpacity={0.85}
//               onPress={() => router.push({
//                 pathname: '/student-profile',
//                 params: {
//                   name: r.name.replace(' (Me)', '')
//                 }
//               })}
//               style={{
//                 flexDirection: 'row',
//                 alignItems: 'center',
//                 paddingVertical: 9,
//                 paddingHorizontal: r.me ? 10 : 0,
//                 marginVertical: 2,
//                 borderRadius: 14,
//                 backgroundColor: r.me ? '#63483D' : 'transparent'
//               }}
//             >
//               <Avatar initials={r.initials} size={38} />

//               <View style={{
//                 flex: 1,
//                 marginLeft: 11
//               }}>
//                 <Text style={{
//                   color: r.me ? '#FFFFFF' : DARK,
//                   fontWeight: '800',
//                   fontSize: 13
//                 }}>
//                   {r.name}
//                 </Text>

//                 <Text style={{
//                   color: r.me ? '#E9CBB8' : MUTED,
//                   fontSize: 11
//                 }}>
//                   ★ {r.stars}   ◷ {r.hours}
//                 </Text>
//               </View>

//               {!r.me && (
//                 <TouchableOpacity
//                   onPress={() => setFollow(f => ({
//                     ...f,
//                     [r.name]: !f[r.name]
//                   }))}
//                   style={{
//                     flexDirection: 'row',
//                     alignItems: 'center',
//                     backgroundColor: follow[r.name]
//                       ? TERRACOTTA
//                       : '#F1E8E0',
//                     borderRadius: 11,
//                     paddingHorizontal: 11,
//                     paddingVertical: 7
//                   }}
//                 >
//                   <Ionicons
//                     name={follow[r.name]
//                       ? 'checkmark'
//                       : 'person-add-outline'}
//                     size={13}
//                     color={follow[r.name] ? '#FFFFFF' : DARK}
//                   />

//                   <Text style={{
//                     marginLeft: 5,
//                     fontSize: 11,
//                     fontWeight: '800',
//                     color: follow[r.name] ? '#FFFFFF' : DARK
//                   }}>
//                     {follow[r.name] ? 'Following' : 'Follow'}
//                   </Text>
//                 </TouchableOpacity>
//               )}
//             </TouchableOpacity>
//           ))}
//         </Card>
//       </FadeIn>

//       {/* SCHEDULE */}

//       <FadeIn delay={220}>
//         <Card>
//           <View style={{
//             flexDirection: 'row',
//             justifyContent: 'space-between',
//             alignItems: 'center',
//             marginBottom: 12
//           }}>
//             <Text style={{
//               color: DARK,
//               fontSize: 16,
//               fontWeight: '900'
//             }}>
//               Schedule
//             </Text>

//             <ChipButton
//               icon="calendar-outline"
//               label="Today"
//               onPress={() => router.push('/schedule-session')}
//             />
//           </View>

//           {[
//             ['02:00 PM', 'Figma basics', 'Session with Areeba', true],
//             ['04:00 PM', 'React Native intro', 'Lecture', false]
//           ].map(([t, a, b, dark]) => (
//             <TouchableOpacity
//               key={t}
//               onPress={() => router.push('/schedule-session')}
//               style={{
//                 flexDirection: 'row',
//                 alignItems: 'center',
//                 marginBottom: 10
//               }}
//             >
//               <Text style={{
//                 width: 62,
//                 color: MUTED,
//                 fontSize: 11
//               }}>
//                 {t}
//               </Text>

//               <View style={{
//                 flex: 1,
//                 borderRadius: 14,
//                 padding: 12,
//                 backgroundColor: dark ? '#63483D' : '#F2E9E1'
//               }}>
//                 <Text style={{
//                   color: dark ? '#FFFFFF' : DARK,
//                   fontWeight: '800',
//                   fontSize: 13
//                 }}>
//                   {a}
//                 </Text>

//                 <Text style={{
//                   color: dark ? '#E9CBB8' : MUTED,
//                   fontSize: 11,
//                   marginTop: 2
//                 }}>
//                   {b}
//                 </Text>
//               </View>
//             </TouchableOpacity>
//           ))}
//         </Card>
//       </FadeIn>

//       {/* DISCOVER SKILLS - HORIZONTAL IMAGE CARDS */}

//       <FadeIn delay={240}>
//         <View style={{
//           marginBottom: 12
//         }}>
//           <Heading
//             title="Discover Skills"
//             subtitle="Find something exciting to learn"
//             right={
//               <SectionLink
//                 label="See all"
//                 onPress={() => router.push('/(tabs)/explore')}
//               />
//             }
//           />
//         </View>

//         <ScrollView
//           horizontal
//           showsHorizontalScrollIndicator={false}
//           contentContainerStyle={{
//             paddingRight: 18,
//             paddingBottom: 15
//           }}
//         >
//           {skills.map((item, i) => (
//             <FadeIn
//               key={item.id}
//               delay={260 + i * 70}
//             >
//               <DiscoverSkillCard
//                 item={item}
//                 onPress={() => router.push(`/skill/${item.id}`)}
//               />
//             </FadeIn>
//           ))}
//         </ScrollView>
//       </FadeIn>

//       {/* SHARE SKILL */}

//       <FadeIn delay={350}>
//         <PrimaryButton
//           title="+  Share a skill"
//           onPress={() => router.push('/post-skill')}
//           style={{ marginTop: 6, marginBottom: 15 }}
//         />
//       </FadeIn>

//     </Screen>
//   );
// }





import React, { useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ImageBackground,
  ScrollView,
} from 'react-native';

import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import Svg, { Circle, G, Text as SvgText } from 'react-native-svg';

import {
  Screen,
  FadeIn,
  Avatar,
  SearchBox,
  Heading,
  SectionLink,
  PrimaryButton,
} from '../../components/UI';

import { COLORS } from '../../constants/theme';
import { skills } from '../../constants/data';

const TERRACOTTA = '#B8755D';
const DARK = '#392C28';
const MUTED = '#95847B';

const WEEKLY_ACTIVITY = [
  { day: 'Mon', hours: 1.5, sessions: 1 },
  { day: 'Tue', hours: 2.5, sessions: 2 },
  { day: 'Wed', hours: 2, sessions: 1 },
  { day: 'Thu', hours: 4, sessions: 3 },
  { day: 'Fri', hours: 3, sessions: 2 },
  { day: 'Sat', hours: 2, sessions: 2 },
  { day: 'Sun', hours: 3.5, sessions: 4 },
];

const SKILL_PROGRESS = [
  { name: 'UI/UX Design', progress: 80 },
  { name: 'React Native', progress: 70 },
  { name: 'Graphic Design', progress: 65 },
  { name: 'Communication', progress: 90 },
];

const SKILL_BREAKDOWN = [
  { name: 'UI/UX Design', value: 35, color: '#B8755D' },
  { name: 'React Native', value: 25, color: '#D9A66F' },
  { name: 'Graphic Design', value: 20, color: '#91A9A0' },
  { name: 'Communication', value: 20, color: '#63483D' },
];

const RANK = [
  { name: 'Areeba Khan', initials: 'AK', stars: 934, hours: '84h' },
  { name: 'Hamza Ali', initials: 'HA', stars: 802, hours: '76h' },
  { name: 'Noor Fatima', initials: 'NF', stars: 789, hours: '52h' },
  { name: 'Maneeha Tariq (Me)', initials: 'MT', stars: 602, hours: '42h', me: true },
];

const Card = ({ children, style }) => (
  <View
    style={[
      {
        backgroundColor: COLORS.white,
        borderRadius: 20,
        padding: 16,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: '#EFE5DC',
      },
      style,
    ]}
  >
    {children}
  </View>
);

// ======================================
// LARGE WEEKLY BAR CHART
// ======================================

const ActivityChart = () => {
  const maxHours = 5;

  return (
    <View style={{ marginTop: 20 }}>

      {/* LEGEND */}

      <View style={{
        flexDirection: 'row',
        gap: 20,
        marginBottom: 20,
        flexWrap: 'wrap',
      }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View style={{
            width: 12,
            height: 12,
            borderRadius: 4,
            backgroundColor: TERRACOTTA,
            marginRight: 7,
          }} />
          <Text style={{ color: MUTED, fontSize: 11 }}>
            Learning Hours
          </Text>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View style={{
            width: 12,
            height: 12,
            borderRadius: 4,
            backgroundColor: '#E5B653',
            marginRight: 7,
          }} />
          <Text style={{ color: MUTED, fontSize: 11 }}>
            Sessions
          </Text>
        </View>
      </View>

      {/* CHART BODY */}

      <View style={{
        flexDirection: 'row',
        height: 235,
      }}>

        {/* Y AXIS */}

        <View style={{
          width: 28,
          justifyContent: 'space-between',
          paddingBottom: 32,
          paddingTop: 2,
        }}>
          {[5, 4, 3, 2, 1, 0].map(value => (
            <Text key={value} style={{
              color: MUTED,
              fontSize: 10,
            }}>
              {value}
            </Text>
          ))}
        </View>

        {/* BAR AREA */}

        <View style={{
          flex: 1,
          position: 'relative',
        }}>

          {/* GRID LINES */}

          <View style={{
            position: 'absolute',
            top: 2,
            left: 0,
            right: 0,
            bottom: 32,
            justifyContent: 'space-between',
          }}>
            {[0, 1, 2, 3, 4, 5].map(value => (
              <View key={value} style={{
                height: 1,
                backgroundColor: '#EEE7E1',
              }} />
            ))}
          </View>

          {/* BARS */}

          <View style={{
            flex: 1,
            flexDirection: 'row',
            justifyContent: 'space-around',
            alignItems: 'flex-end',
            paddingBottom: 32,
          }}>
            {WEEKLY_ACTIVITY.map(item => (
              <View
                key={item.day}
                style={{
                  flex: 1,
                  alignItems: 'center',
                  height: '100%',
                  justifyContent: 'flex-end',
                }}
              >
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'flex-end',
                  height: '100%',
                  gap: 4,
                }}>

                  {/* LEARNING HOURS BAR */}

                  <View style={{
                    width: 13,
                    height: `${(item.hours / maxHours) * 90}%`,
                    minHeight: 4,
                    backgroundColor: TERRACOTTA,
                    borderRadius: 5,
                  }} />

                  {/* SESSIONS BAR */}

                  <View style={{
                    width: 13,
                    height: `${(item.sessions / maxHours) * 90}%`,
                    minHeight: 4,
                    backgroundColor: '#E5B653',
                    borderRadius: 5,
                  }} />

                </View>

                <Text style={{
                  position: 'absolute',
                  bottom: -22,
                  fontSize: 10,
                  color: DARK,
                  fontWeight: '700',
                }}>
                  {item.day}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
};

// ======================================
// DONUT CHART
// ======================================

const DonutChart = () => {
  const radius = 65;
  const strokeWidth = 23;
  const circumference = 2 * Math.PI * radius;

  let currentOffset = 0;

  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={175} height={175} viewBox="0 0 175 175">
        <G rotation="-90" origin="87.5, 87.5">
          {SKILL_BREAKDOWN.map(item => {
            const segment = (item.value / 100) * circumference;
            const offset = currentOffset;
            currentOffset += segment;

            return (
              <Circle
                key={item.name}
                cx="87.5"
                cy="87.5"
                r={radius}
                fill="none"
                stroke={item.color}
                strokeWidth={strokeWidth}
                strokeDasharray={`${segment} ${circumference - segment}`}
                strokeDashoffset={-offset}
              />
            );
          })}
        </G>

        <SvgText
          x="87.5"
          y="83"
          fontSize="23"
          fontWeight="bold"
          fill={DARK}
          textAnchor="middle"
        >
          100%
        </SvgText>

        <SvgText
          x="87.5"
          y="102"
          fontSize="10"
          fill={MUTED}
          textAnchor="middle"
        >
          Skills
        </SvgText>
      </Svg>
    </View>
  );
};

// ======================================
// DISCOVER SKILL CARD
// ======================================

const DiscoverSkillCard = ({ item, onPress }) => (
  <TouchableOpacity
    activeOpacity={0.88}
    onPress={onPress}
    style={{
      width: 265,
      backgroundColor: '#FFFFFF',
      borderRadius: 21,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: '#EFE5DC',
      marginRight: 14,
      elevation: 3,
      shadowColor: '#604333',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.09,
      shadowRadius: 9,
    }}
  >
    <View style={{ height: 155 }}>
      <Image
        source={{ uri: item.image }}
        style={{ width: '100%', height: '100%' }}
        resizeMode="cover"
      />

      <View style={{
        position: 'absolute',
        top: 12,
        left: 12,
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 12,
        paddingVertical: 7,
        borderRadius: 20,
      }}>
        <Text style={{
          color: TERRACOTTA,
          fontSize: 10,
          fontWeight: '800',
        }}>
          {item.tag}
        </Text>
      </View>

      <View style={{
        position: 'absolute',
        bottom: 11,
        right: 12,
        backgroundColor: 'rgba(255,255,255,0.94)',
        paddingHorizontal: 9,
        paddingVertical: 6,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
      }}>
        <Ionicons name="star" size={12} color="#D69A45" />
        <Text style={{
          color: DARK,
          fontSize: 11,
          fontWeight: '800',
          marginLeft: 4,
        }}>
          {item.rating}
        </Text>
      </View>
    </View>

    <View style={{ padding: 15 }}>
      <Text style={{
        fontSize: 17,
        fontWeight: '900',
        color: DARK,
      }}>
        {item.title}
      </Text>

      <Text style={{
        fontSize: 11,
        color: MUTED,
        marginTop: 5,
      }}>
        {item.category} · {item.level}
      </Text>

      <View style={{
        height: 1,
        backgroundColor: '#F0E7DF',
        marginVertical: 13,
      }} />

      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 8,
          flex: 1,
        }}>
          <Avatar
            initials={item.initials}
            size={32}
            color={item.color}
          />

          <View style={{ flex: 1 }}>
            <Text style={{
              color: DARK,
              fontSize: 11,
              fontWeight: '800',
            }}>
              {item.owner}
            </Text>

            <Text style={{
              color: MUTED,
              fontSize: 9,
              marginTop: 2,
            }}>
              Skill mentor
            </Text>
          </View>
        </View>

        <Ionicons
          name="arrow-up-right-circle"
          size={25}
          color={TERRACOTTA}
        />
      </View>
    </View>
  </TouchableOpacity>
);

// ======================================
// HOME SCREEN
// ======================================

export default function Home() {
  const router = useRouter();
  const [follow, setFollow] = useState({});

  const totalHours = WEEKLY_ACTIVITY.reduce(
    (total, item) => total + item.hours,
    0
  );

  const totalSessions = WEEKLY_ACTIVITY.reduce(
    (total, item) => total + item.sessions,
    0
  );

  return (
    <Screen>

      {/* WELCOME HEADER */}

      <FadeIn>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: 20,
        }}>
          <TouchableOpacity
            onPress={() => router.push('/(tabs)/profile')}
          >
            <Avatar initials="MT" size={46} />
          </TouchableOpacity>

          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={{ color: MUTED, fontSize: 12 }}>
              Welcome back
            </Text>

            <Text style={{
              color: DARK,
              fontSize: 20,
              fontWeight: '900',
            }}>
              Maneeha Tariq
            </Text>
          </View>

          <TouchableOpacity
            onPress={() => router.push('/notifications')}
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              backgroundColor: TERRACOTTA,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons
              name="notifications"
              size={19}
              color="#FFFFFF"
            />

            <View style={{
              position: 'absolute',
              top: 10,
              right: 11,
              width: 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: '#F5C27D',
              borderWidth: 1,
              borderColor: '#FFFFFF',
            }} />
          </TouchableOpacity>
        </View>
      </FadeIn>

      {/* HERO IMAGE */}

      <FadeIn delay={60}>
        <ImageBackground
          source={{
            uri: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&auto=format&fit=crop&q=90',
          }}
          resizeMode="cover"
          imageStyle={{ borderRadius: 24 }}
          style={{
            height: 245,
            borderRadius: 24,
            overflow: 'hidden',
            justifyContent: 'flex-end',
            marginBottom: 20,
          }}
        >
          <View style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: 'rgba(42,29,23,0.60)',
          }} />

          <View style={{ padding: 19 }}>
            <Text style={{
              color: '#F8DCCB',
              fontSize: 10,
              fontWeight: '900',
              letterSpacing: 1.5,
              marginBottom: 10,
            }}>
              ✦ LEARN • SHARE • GROW
            </Text>

            <Text style={{
              color: '#FFFFFF',
              fontSize: 25,
              fontWeight: '900',
              lineHeight: 32,
            }}>
              Skills Grow Better
              {'\n'}Together.
            </Text>

            <Text style={{
              color: '#F4E9E1',
              fontSize: 12,
              lineHeight: 19,
              marginTop: 8,
              maxWidth: 255,
            }}>
              Share your knowledge, discover new talents
              and connect with amazing people.
            </Text>

            <TouchableOpacity
              onPress={() => router.push('/(tabs)/explore')}
              style={{
                backgroundColor: TERRACOTTA,
                alignSelf: 'flex-start',
                paddingHorizontal: 17,
                paddingVertical: 11,
                borderRadius: 12,
                marginTop: 14,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 7,
              }}
            >
              <Text style={{
                color: '#FFFFFF',
                fontWeight: '800',
                fontSize: 12,
              }}>
                Explore Skills
              </Text>

              <Ionicons
                name="arrow-forward"
                size={14}
                color="#FFFFFF"
              />
            </TouchableOpacity>
          </View>
        </ImageBackground>
      </FadeIn>

      {/* SEARCH */}

      <FadeIn delay={90}>
        <SearchBox />
      </FadeIn>

      {/* ANALYTICS DASHBOARD */}

      <FadeIn delay={100}>
        <View style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 22,
          borderWidth: 1,
          borderColor: '#EFE5DC',
          padding: 15,
          marginTop: 16,
          marginBottom: 15,
        }}>

          <Text style={{
            color: DARK,
            fontSize: 17,
            fontWeight: '900',
            marginBottom: 14,
          }}>
            Your Learning Dashboard
          </Text>

          {/* SUMMARY CARDS */}

          <View style={{
            flexDirection: 'row',
            gap: 8,
          }}>
            {[
              {
                icon: 'book-outline',
                value: '12',
                label: 'Skills Shared',
                color: TERRACOTTA,
              },
              {
                icon: 'time-outline',
                value: '42.5h',
                label: 'Learning Hours',
                color: '#D9A66F',
              },
              {
                icon: 'people-outline',
                value: '18',
                label: 'Sessions',
                color: '#91A9A0',
              },
            ].map(item => (
              <View key={item.label} style={{
                flex: 1,
                backgroundColor: '#FBF8F5',
                borderRadius: 14,
                paddingVertical: 14,
                paddingHorizontal: 5,
                alignItems: 'center',
                borderWidth: 1,
                borderColor: '#F0E7DF',
              }}>
                <Ionicons
                  name={item.icon}
                  size={23}
                  color={item.color}
                />

                <Text style={{
                  color: DARK,
                  fontSize: 19,
                  fontWeight: '900',
                  marginTop: 7,
                }}>
                  {item.value}
                </Text>

                <Text style={{
                  color: MUTED,
                  fontSize: 9,
                  textAlign: 'center',
                  marginTop: 4,
                }}>
                  {item.label}
                </Text>
              </View>
            ))}
          </View>

          {/* LEARNING ACTIVITY */}

          <View style={{
            height: 1,
            backgroundColor: '#EFE5DC',
            marginVertical: 20,
          }} />

          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <Text style={{
              color: DARK,
              fontSize: 16,
              fontWeight: '900',
            }}>
              Learning Activity
            </Text>

            <Text style={{
              color: TERRACOTTA,
              fontSize: 11,
              fontWeight: '800',
              backgroundColor: '#F8EEE8',
              paddingHorizontal: 10,
              paddingVertical: 7,
              borderRadius: 9,
            }}>
              This Week
            </Text>
          </View>

          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: 13,
          }}>
            <Text style={{
              color: DARK,
              fontSize: 26,
              fontWeight: '900',
            }}>
              {totalHours}h
            </Text>

            <Text style={{
              color: MUTED,
              fontSize: 11,
              marginLeft: 8,
              marginTop: 7,
            }}>
              Total learning this week
            </Text>
          </View>

          {/* NEW BAR CHART */}

          <ActivityChart />

          {/* GRAPH SUMMARY */}

          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-around',
            backgroundColor: '#FBF8F5',
            borderRadius: 13,
            padding: 13,
            marginTop: 16,
          }}>
            <View style={{ alignItems: 'center' }}>
              <Text style={{
                color: DARK,
                fontSize: 21,
                fontWeight: '900',
              }}>
                {totalHours}h
              </Text>

              <Text style={{ color: MUTED, fontSize: 10 }}>
                Learning Hours
              </Text>
            </View>

            <View style={{
              width: 1,
              backgroundColor: '#E6DCD3',
            }} />

            <View style={{ alignItems: 'center' }}>
              <Text style={{
                color: DARK,
                fontSize: 21,
                fontWeight: '900',
              }}>
                {totalSessions}
              </Text>

              <Text style={{ color: MUTED, fontSize: 10 }}>
                Sessions
              </Text>
            </View>
          </View>

          {/* SKILL PROGRESS */}

          <View style={{
            height: 1,
            backgroundColor: '#EFE5DC',
            marginVertical: 20,
          }} />

          <Text style={{
            color: DARK,
            fontSize: 16,
            fontWeight: '900',
            marginBottom: 17,
          }}>
            Skill Progress
          </Text>

          {SKILL_PROGRESS.map(item => (
            <View key={item.name} style={{ marginBottom: 17 }}>
              <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginBottom: 8,
              }}>
                <Text style={{
                  color: DARK,
                  fontSize: 12,
                  fontWeight: '700',
                }}>
                  {item.name}
                </Text>

                <Text style={{
                  color: TERRACOTTA,
                  fontSize: 12,
                  fontWeight: '900',
                }}>
                  {item.progress}%
                </Text>
              </View>

              <View style={{
                height: 11,
                backgroundColor: '#F0EAE5',
                borderRadius: 7,
                overflow: 'hidden',
              }}>
                <View style={{
                  width: `${item.progress}%`,
                  height: '100%',
                  backgroundColor: TERRACOTTA,
                  borderRadius: 7,
                }} />
              </View>
            </View>
          ))}

          {/* SKILL BREAKDOWN */}

          <View style={{
            height: 1,
            backgroundColor: '#EFE5DC',
            marginVertical: 5,
          }} />

          <Text style={{
            color: DARK,
            fontSize: 16,
            fontWeight: '900',
            marginTop: 15,
          }}>
            Skill Breakdown
          </Text>

          <Text style={{
            color: MUTED,
            fontSize: 11,
            marginTop: 4,
          }}>
            Your skills by category
          </Text>

          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-around',
            marginTop: 12,
          }}>
            <DonutChart />

            <View style={{
              flex: 1,
              marginLeft: 8,
            }}>
              {SKILL_BREAKDOWN.map(item => (
                <View key={item.name} style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: 13,
                }}>
                  <View style={{
                    width: 11,
                    height: 11,
                    borderRadius: 3,
                    backgroundColor: item.color,
                    marginRight: 8,
                  }} />

                  <View style={{ flex: 1 }}>
                    <Text style={{
                      color: DARK,
                      fontSize: 10,
                      fontWeight: '700',
                    }}>
                      {item.name}
                    </Text>
                  </View>

                  <Text style={{
                    color: DARK,
                    fontSize: 11,
                    fontWeight: '900',
                  }}>
                    {item.value}%
                  </Text>
                </View>
              ))}
            </View>
          </View>

        </View>
      </FadeIn>

      {/* COMMUNITY RANKING */}

      <FadeIn delay={180}>
        <Card>
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 10,
          }}>
            <Text style={{
              color: DARK,
              fontSize: 16,
              fontWeight: '900',
            }}>
              Community rank
            </Text>

            <SectionLink
              label="View all"
              onPress={() => router.push('/(tabs)/explore')}
            />
          </View>

          {RANK.map(r => (
            <TouchableOpacity
              key={r.name}
              activeOpacity={0.85}
              onPress={() => router.push({
                pathname: '/student-profile',
                params: {
                  name: r.name.replace(' (Me)', ''),
                },
              })}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: 9,
                paddingHorizontal: r.me ? 10 : 0,
                marginVertical: 2,
                borderRadius: 14,
                backgroundColor: r.me ? '#63483D' : 'transparent',
              }}
            >
              <Avatar initials={r.initials} size={38} />

              <View style={{
                flex: 1,
                marginLeft: 11,
              }}>
                <Text style={{
                  color: r.me ? '#FFFFFF' : DARK,
                  fontWeight: '800',
                  fontSize: 13,
                }}>
                  {r.name}
                </Text>

                <Text style={{
                  color: r.me ? '#E9CBB8' : MUTED,
                  fontSize: 11,
                }}>
                  ★ {r.stars}   ◷ {r.hours}
                </Text>
              </View>

              {!r.me && (
                <TouchableOpacity
                  onPress={() => setFollow(f => ({
                    ...f,
                    [r.name]: !f[r.name],
                  }))}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    backgroundColor: follow[r.name]
                      ? TERRACOTTA
                      : '#F1E8E0',
                    borderRadius: 11,
                    paddingHorizontal: 11,
                    paddingVertical: 7,
                  }}
                >
                  <Ionicons
                    name={follow[r.name]
                      ? 'checkmark'
                      : 'person-add-outline'}
                    size={13}
                    color={follow[r.name] ? '#FFFFFF' : DARK}
                  />

                  <Text style={{
                    marginLeft: 5,
                    fontSize: 11,
                    fontWeight: '800',
                    color: follow[r.name] ? '#FFFFFF' : DARK,
                  }}>
                    {follow[r.name] ? 'Following' : 'Follow'}
                  </Text>
                </TouchableOpacity>
              )}
            </TouchableOpacity>
          ))}
        </Card>
      </FadeIn>

      {/* SCHEDULE */}

      <FadeIn delay={220}>
        <Card>
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 12,
          }}>
            <Text style={{
              color: DARK,
              fontSize: 16,
              fontWeight: '900',
            }}>
              Schedule
            </Text>

            <TouchableOpacity
              onPress={() => router.push('/session-schedule')}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: '#F8EEE8',
                paddingHorizontal: 11,
                paddingVertical: 8,
                borderRadius: 10,
              }}
            >
              <Ionicons
                name="calendar-outline"
                size={14}
                color={TERRACOTTA}
              />

              <Text style={{
                color: TERRACOTTA,
                fontSize: 11,
                fontWeight: '800',
                marginLeft: 5,
              }}>
                Today
              </Text>
            </TouchableOpacity>
          </View>

          {[
            ['02:00 PM', 'Figma basics', 'Session with Areeba', true],
            ['04:00 PM', 'React Native intro', 'Lecture', false],
          ].map(([t, a, b, dark]) => (
            <TouchableOpacity
              key={t}
              onPress={() => router.push('/session-schedule')}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginBottom: 10,
              }}
            >
              <Text style={{
                width: 62,
                color: MUTED,
                fontSize: 11,
              }}>
                {t}
              </Text>

              <View style={{
                flex: 1,
                borderRadius: 14,
                padding: 12,
                backgroundColor: dark ? '#63483D' : '#F2E9E1',
              }}>
                <Text style={{
                  color: dark ? '#FFFFFF' : DARK,
                  fontWeight: '800',
                  fontSize: 13,
                }}>
                  {a}
                </Text>

                <Text style={{
                  color: dark ? '#E9CBB8' : MUTED,
                  fontSize: 11,
                  marginTop: 2,
                }}>
                  {b}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </Card>
      </FadeIn>

      {/* DISCOVER SKILLS */}

      <FadeIn delay={240}>
        <View style={{ marginBottom: 12 }}>
          <Heading
            title="Discover Skills"
            subtitle="Find something exciting to learn"
            right={
              <SectionLink
                label="See all"
                onPress={() => router.push('/(tabs)/explore')}
              />
            }
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingRight: 18,
            paddingBottom: 15,
          }}
        >
          {skills.map((item, i) => (
            <FadeIn key={item.id} delay={260 + i * 70}>
              <DiscoverSkillCard
                item={item}
                onPress={() => router.push(`/skill/${item.id}`)}
              />
            </FadeIn>
          ))}
        </ScrollView>
      </FadeIn>

      {/* SHARE SKILL */}

      <FadeIn delay={350}>
        <PrimaryButton
          title="+  Share a skill"
          onPress={() => router.push('/post-skill')}
          style={{ marginTop: 6, marginBottom: 15 }}
        />
      </FadeIn>

    </Screen>
  );
}


