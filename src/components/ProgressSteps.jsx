// IMPORTS

import { Fragment } from 'react';
import { StyleSheet, Text, View } from 'react-native';


// Progress steps function to return JSX describing the step tracker
// steps is a list like: { id, label, icon, state } where state is 'done', 'active' or 'todo'


export default function ProgressSteps({ steps }) {
  return (
    <View style={styles.row}>
      {steps.map((step, index) => (
        <Fragment key={step.id}>
          <View style={styles.step}>
            <View
              style={[
                styles.circle,
                step.state === 'done' && styles.circleDone,
                step.state === 'active' && styles.circleActive,
              ]}
            >
              <Text
                accessible={false}
                style={[styles.icon, step.state === 'done' && styles.iconDone]}
              >
                {step.state === 'done' ? '✓' : step.icon}
              </Text>
            </View>
            <Text style={styles.label}>{step.label}</Text>
          </View>

          {index < steps.length - 1 && (
            <View style={[styles.line, step.state === 'done' && styles.lineDone]} />
          )}
        </Fragment>
      ))}
    </View>
  );
}

//STYLING BELOW

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  step: {
    width: 64,
    alignItems: 'center',
  },
  circle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#CBD5CF',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleDone: {
    borderColor: '#008F4C',
    backgroundColor: '#008F4C',
  },
  circleActive: {
    borderColor: '#008F4C',
  },
  icon: {
    fontSize: 14,
    color: '#52685F',
  },
  iconDone: {
    fontWeight: '700',
    color: '#FFFFFF',
  },
  label: {
    marginTop: 4,
    fontSize: 9,
    lineHeight: 12,
    textAlign: 'center',
    color: '#18332A',
  },
  line: {
    flex: 1,
    height: 2,
    marginTop: 15,
    backgroundColor: '#CBD5CF',
  },
  lineDone: {
    backgroundColor: '#008F4C',
  },
});