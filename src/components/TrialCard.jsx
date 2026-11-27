
import { Link } from 'react-router'

function TrialCard(props) {
    const completionStorageKey = `trial-${props.trialId}-complete`







    return (
      <section>
        <h2><Link to={`/trials/${props.trialId}`}>{props.trialTitle}</Link></h2>
        <p>{props.challengeText}</p>
        <p>Expected output: {props.expectedOutput}</p>
        


        <label>
          <input
            type="checkbox"
            checked={props.isTrialComplete}
            onChange={(event) => {
              localStorage.setItem(completionStorageKey, event.target.checked)
              props.onTrialCompleteChange(event.target.checked)
            }}
          />
          {`Mark Trial ${props.trialId} Complete`}
        </label>
      </section>
    )

}

export default TrialCard


      