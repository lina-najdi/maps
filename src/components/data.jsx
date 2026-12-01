import { Mosque, Hospital, FireExtinguisher, ShoppingBag, Siren } from 'lucide-react'
import { mosqueIcon, fireIcon, shopIcon, hospitalIcon, hajjIcon, policeIcon } from '../components/icons.jsx'

const Mosques = [
    { name: 'الكعبة المشرفة', coords: [21.422487, 39.826206], pic: '/alKaaba.png', description: 'hhggfdcvhh' },
    { name: 'جامع عائشة الراجحي', coords: [21.384363599026106, 39.87332619998129], pic: '/AMosque.png', description: 'hhggfdcvhh' },
    { name: 'جامع ام المؤمنين', coords: [21.47166315108814, 39.80151136058605], pic: '/ummMosque.png', description: 'hhggfdcvhh' },
    { name: 'مسجد الجعرانة', coords: [21.5324, 39.9376], pic: '/jeranaMosque.png', description: 'hhggfdcvhh' },
    { name: 'مسجد نمرة', coords: [21.3535, 39.9545], pic: '/nemra.png', description: 'hhggfdcvhh' },
    { name: 'مسجد البيعة', coords: [21.424906704222362, 39.867496532511105], pic: '/albeaa.png', description: 'hhggfdcvhh' },
    { name: 'مسجد الخيف', coords: [21.4139, 39.8908], pic: '/alkhif.png', description: 'hhggfdcvhh' },
    { name: 'مسجد المشعر الحرام', coords: [21.3870, 39.9200], pic: '/almasher.png', description: 'hhggfdcvhh' },
]
const Police = [
    { name: 'مركز شرطة العزيزية', coords: [21.391385059841994, 39.8875910364908] },
    { name: 'شرطة العاصمة المقدسة', coords: [21.40353207128921, 39.82167306705522] },
    { name: ' مركز شرطة الحرم', coords: [21.425266309504227, 39.83025613629564] },
    { name: 'مركز شرطة الكعكية', coords: [21.382433985071977, 39.79369226262435] },
    { name: 'مركز شرطة مشعر مزدلفة', coords: [21.391621901674597, 39.91023154314973] },
    { name: 'مركز شرطة المعابدة', coords: [21.470096232279992, 39.912242666015416] },
    { name: ' مركز شرطة الشرائع', coords: [21.46833505235447, 39.944594230142215] },
    { name: 'مركز شرطة التنعيم', coords: [21.511868361973196, 39.79135318130478] }

]

const Fire = [
    { name: '  مركز الدفاع المدني 101', coords: [21.417499793954622, 39.87392430721702] },
    { name: ' 108 مركز الدفاع المدني', coords: [21.421251312694007, 39.881140182314624] },
    { name: 'قيادة المركز الاول الدفاع المدني منى', coords: [21.41597771593053, 39.879938552663454] },
    { name: 'مركز الدفاع المدني الششه', coords: [21.435153518562633, 39.854618499299534] },
    { name: 'مركز الدفاع المدني العدل', coords: [21.45076033089639, 39.86457889242308] },
    { name: 'مركز الدفاع المدني بالمسفله', coords: [21.414309794097264, 39.8219653552518] },
    { name: 'مركز الدفاع المدني', coords: [21.40755138328444, 39.789313781403926] },
    { name: 'مركز الدفاع بمحطة قطار الحرمين  ', coords: [21.404145042060883, 39.78806346003241] },
    { name: 'مركز الدفاع المدني  ', coords: [21.49123316582201, 39.790368078720604] },
    { name: 'مركز الدفاع المدني  ', coords: [21.438249543641014, 39.78701429717793] },
    { name: 'مركز الدفاع بالاسكان  ', coords: [21.409240076492686, 39.776877256948325] },

]

const Shops = [
    { name: '  مكة مول', coords: [21.3913784726764, 39.88456734600373], pic: '/makkahMall.png' },
    { name: 'الحجاز مول', coords: [21.423923655806234, 39.782188190183334], pic: '/alhejaz.png' },
    { name: 'الضيافة مول', coords: [21.441765455593057, 39.80043959018321], pic: '/diafa.png' },
    { name: 'السرايا مول', coords: [21.428733727245135, 39.78567169313991], pic: '/saraya.png' },
]

const Hospitals = [
    { name: 'مستشفى حراء العام', coords: [21.486548563500616, 39.788967105526766], pic: '/heraa.png' },
    { name: 'مستشفى النور التخصصي', coords: [21.386208290230677, 39.860149372147035], pic: '/noor.png' },
    { name: 'مستشفى الملك فيصل', coords: [21.43529605108186, 39.853499396169966], pic: '/KingFaisal.png' },
    { name: 'مستشفى الملك عبدالعزيز', coords: [21.44233380931681, 39.807897806068745], pic: '/KingAbdulaziz.png' },
    { name: 'مستشفى الاطفال والولادة', coords: [21.37640831994925, 39.88060198147204], pic: '/kids.png' },
    { name: 'مستشفى الملك عبدالله الطبية', coords: [ 21.382284, 39.88139], pic: '/Kingabdullah.png' },

   
]

const Hajj = [
    { name: 'مشعر منى', coords: [21.41651687883023, 39.87668516771428], pic: '/mena.png' },
    { name: 'مشعر عرفات ', coords: [21.355963742296463, 39.98420188986627], pic: '/arfa.png' },
    { name: 'مشعر مزدلفة', coords: [21.389220600543034, 39.914447426005296], pic: '/muzdalifa.png' },
]

export const LAYERS = [
    { id: 'mosques', label: 'مساجد', places: Mosques, icon: mosqueIcon, ButtonIcon: Mosque },
    { id: 'hospitals', label: 'مستشفيات', places: Hospitals, icon: hospitalIcon, ButtonIcon: Hospital },
    { id: 'hajj', label: 'المشاعر', places: Hajj, icon: hajjIcon, ButtonIcon: Mosque },
    { id: 'fire', label: 'الدفاع المدني', places: Fire, icon: fireIcon, ButtonIcon: FireExtinguisher },
    { id: 'shops', label: 'مراكز تجارية', places: Shops, icon: shopIcon, ButtonIcon: ShoppingBag },
    { id: 'police', label: 'الشرطة', places: Police, icon: policeIcon, ButtonIcon: Siren },
]