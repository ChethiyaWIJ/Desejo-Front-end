import styles from './aboutDesejo.module.scss'
import FacebookIcon from '../../assets/Icons/about-facebook-icon.svg'
import LinkedInIcon from '../../assets/Icons/about-linkedIn-icon.svg'
import WhatsappIcon from '../../assets/Icons/about-whatsapp-icon.svg'
import MailIcon from '../../assets/Icons/about-mail-icon.svg'

const AboutDesejo = () => {
  return (
    <div className={styles.wrapper}>
        <div className={styles.mainContianer}>
            <p className={styles.title}>ABOUT DESEJO</p>
            <p className={styles.description}>Desejo has one purpose. To search the world for pieces of uncompromising and unique beauty. Select furnishings and fittings with an innate quality that evoke desire. Products of extraordinary imagination and craft, created to last by master designers and craftsmen. From couches and tables, to door furniture, lighting and mirrors. Each with its own unique story, that in turn combines to tell the story of your tastes. A window into who you really are. In a home retreat, fine hotel, museum or gallery, bespoke workplace or perhaps on your yacht, Desejo lets you reveal yourself. Tell your story with Desejo.</p>
            <div className={styles.iconContainer}>
                <img src={FacebookIcon} alt="facebook-icon" />
                <img src={LinkedInIcon} alt="facebook-icon" />
                <img src={WhatsappIcon} alt="facebook-icon" />
                <img src={MailIcon} alt="facebook-icon" />
            </div>
        </div>
    </div>
  )
}

export default AboutDesejo