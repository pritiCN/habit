import React, { useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { useHabits } from '../../../context/HabitsContext'
import { common } from '../../../styles/common'
import { colors, spacing } from '../../../styles/theme'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { getHisrotyData } from '../../../utils/habitStatus'
const loadMoreNumber = 7

const TabActivityHistory = () => {
  const {currentHabit: habit} = useHabits()
  const [pagination, setPagination] = useState<number>(loadMoreNumber)
  const [tab, setTab] = useState<string>('all')
  if(!habit) return null;
  const progrssDays = habit?.dayProgress ?? {};
  const tabs = [
    {key: 'all', label: 'All'},
    {key: 'completed', label: 'Completed'},
    {key: 'missed', label: 'Missed'},
  ]
  const filteredDate = getHisrotyData(habit).filter((item) => {
    if(tab === 'completed') return item.status
    if(tab === 'missed') return !item.status
    return true
  })
  
  return (
    <View style={[common.buttonStack, { marginTop: spacing.md }]}>
      <View style={[common.chipWrap, { justifyContent: 'flex-end' }]}>
        {
          tabs.map((t) => {
            const isActive = tab === t.key
            return(
              <TouchableOpacity
                key={t.key}
                style={[
                  common.chip,
                  { paddingHorizontal: spacing.md, backgroundColor: isActive ? colors.primary : colors.inputBackground },
                ]}
                onPress={() => {
                  setTab(t.key)
                  setPagination(loadMoreNumber)
                }}
              >
                <Text style={[common.chipText, { color: isActive ? colors.onPrimary : colors.textMuted }]}>{t.label}</Text>
              </TouchableOpacity>
            )
          })
        }
      </View>
      <Text style={common.label}>Recent History</Text>
      {
        filteredDate.slice(0, pagination).map((item, i) => {
          const date = new Date(`${item.date}T12:00:00`)
          const formattedDate = date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          });
          const progress = progrssDays[item.date]
          const rowColor = item.status ? '#4caf50' : '#F44336';
          
          return(
            <View
              key={i}
              style={[
                common.tile,
                common.rowBetween,
                { backgroundColor: `${rowColor}0D`, borderColor: `${rowColor}26` },
              ]}
            >
              <View style={common.buttonRow}>
                <Text style={common.label}>{formattedDate}</Text>
                <Text style={common.subtitle}>
                   {
                     progress && `${progress.get}/${progress.set}`
                   }
                </Text>
              </View>
              <View>
                {
                  item.status ? (
                    <View style={[common.chip, { backgroundColor: `${rowColor}1A` }]}>
                      <MaterialCommunityIcons name="check" color={rowColor} size={16} />
                      <Text style={[common.chipText, { color: `${rowColor}` }]}>Completed</Text>
                    </View>

                  ) : (
                    <View style={[common.chip, { backgroundColor: `${rowColor}1A` }]}>
                      <MaterialCommunityIcons name="close" color={rowColor} size={16} />
                      <Text style={[common.chipText, { color: rowColor }]}>Missed</Text>
                    </View>
                  )
                }
              </View>
            </View>
          )
        })
      }
      {
        filteredDate.length > pagination && (
          <TouchableOpacity
            style={[common.buttonOutline, { borderColor: colors.border }]}
            onPress={() => setPagination((prev) => prev + loadMoreNumber)}
          >
            <Text style={common.label}>Load More</Text>
            <MaterialCommunityIcons name="chevron-down" color={colors.text} size={20} />
          </TouchableOpacity>
        )
      }
    </View>
  )
}

export default TabActivityHistory