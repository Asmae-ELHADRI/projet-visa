import style from './css/steps-section.module.css';

function StepSection() {
    return (
        <div>
            <div className={style.stepsHeader}>
                <p>Staart now</p>
            </div>
            <div className={style.stepsContainer}>
                <div className={style.stepItem}>
                    <div className={style.stepImage}>
                        <img src="./images/steps/step-1.png" alt="steps" />
                    </div>
                    <div className={style.stepText}>
                        <p>M3loomaat</p>
                        <p>chwya m3loomat o dakchi, mhm 7aal compte o jrab lvisa dyalk o rak tmaa hhh</p>
                    </div>
                </div>

                <div className={style.stepItem}>
                    <div className={style.stepImage}>
                        <img src="./images/steps/step-2.png" alt="steps" />
                    </div>
                    <div className={style.stepText}>
                        <p>M3loomaat</p>
                        <p>chwya m3loomat o dakchi, mhm 7aal compte o jrab lvisa dyalk o rak tmaa hhh</p>
                    </div>
                </div>

                <div className={style.stepItem}>
                    <div className={style.stepImage}>
                        <img src="./images/steps/step-3.png" alt="steps" />
                    </div>
                    <div className={style.stepText}>
                        <p>M3loomaat</p>
                        <p>chwya m3loomat o dakchi, mhm 7aal compte o jrab lvisa dyalk o rak tmaa hhh</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default StepSection;