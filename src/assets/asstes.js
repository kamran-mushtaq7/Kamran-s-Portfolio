import { FaCode, FaDesktop, FaMicrochip, FaMobile, FaReact, FaRProject, FaSchool } from 'react-icons/fa6'
import profileImg from '../assets/profile.png'
import { FaProjectDiagram } from 'react-icons/fa'

// importing images
import GuessNumbers from '../assets/GuessNumbers.jpg'
import NutrixClone from '../assets/NutrixClone.jpg'
import PortfolioReact from '../assets/PortfolioReact.jpg'
import CheckWeather from '../assets/CheckWeather.jpg'



export const assets = {
    profileImg,
    GuessNumbers,
    NutrixClone,
    PortfolioReact,
    CheckWeather
}


export const navMenu = ['Home', 'Work', 'Skills', 'About', 'Contact']


export const skillsData = [

    {
        icon: FaReact,
        title: 'Frontend',
        technologies: [ 'Html', 'Css', 'Javascript']
    },
    {
        icon: FaCode ,
        title: 'Frameworks',
        technologies: ['React.js', 'Tailwindcss']
    },

    {
        icon: FaMicrochip,
        title: 'Database',
        technologies: ['SQL', 'PostgreSQL']
    },
    
    {
        icon: FaDesktop,
        title: 'UI/UX',
        technologies: ['Figma Designs', 'Logo Creation']
    },
    
    {
        icon: FaMobile,
        title: 'Mobile',
        technologies: ['React Native', 'Android']
    },
]



export const projectData = [
    {
        title: 'Guess Numbers',
        description: 'In this game you can guess numbers between 1 to 100 and check if you are correct or not. You can also reset the game to start it from scratch to guess the number.',
        image: GuessNumbers,
        tech: ['HTML ', 'CSS ', 'JavaScript']
    },
    {
        title: 'Nutrix Clone',
        description: 'A modern Fruites and vegetables selling  platform where you can get fresh fruits and vegetable. Also you can get the best deals on your favorite products.',
        image: NutrixClone,
        tech: ['HTML', 'CSS', 'Bootstrap', 'JavaScript']
    },
    {
        title: 'Portfolio React',
        description: 'This is my portfolio website built using React.js and Tailwindcss. It showcases my skills, projects, and contact information in a visually appealing and responsive design.',
        image: PortfolioReact,
        tech: ['CSS', 'Tailwindcss', 'React.js']
    },
    {
        title: 'Check Weather',
        description: 'A weather application that allows users to check the current weather and forecasts for different locations. It provides real-time weather data, including temperature, humidity, wind speed.',
        image: CheckWeather,
        tech: ['HTML', 'CSS', 'JavaScript']
    }
]

export const profileData = [
    {
        icon: FaCode ,
        title: 'Language',
        technologies : ['Javascript','React', 'Tailwindcss']
    },
    {
        icon: FaSchool ,
        title: 'Education',
        technologies : ['Graduation in Compuer Science']
    },
    {
        icon: FaProjectDiagram ,
        title: 'Projects',
        technologies : ['Built more than 5+ projects']
    },
]