// IMPORTS

import { Fragment } from 'react';
import { Text, View } from 'react-native';
import { progressStepsStyles as styles } from '../constants/CommonStyles';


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
