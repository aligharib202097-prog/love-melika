export interface HiddenMessage {id:string;title?:string;text:string;image?:string;audio?:string;position?:[number,number,number];effect?:string;sound?:string}
// هر ستاره، عکس و آهنگ اختصاصی خودش را از پوشه‌ی متناظر بارگذاری می‌کند.
export const hiddenMessages:HiddenMessage[]=[
{id:'star-1',title:'روز ایونت آب بازی',text:'یعنی هر حی بخام از اون روز بگم کم گفتم خیییلی روز خوبی بود هنوز اوکی نشده بودیم ولی نعامل زیادی داشتبم(خب خجالت میکشیدم).',image:`${import.meta.env.BASE_URL}media/stars/star-1/photo.jpg`,audio:`${import.meta.env.BASE_URL}media/stars/star-1/music.m4a`},
{id:'star-2',title:'اولین دیتمونن',text:'به شخصه میتونم بگن پر استرس ترین وز زندگیم بود ولی در عین حال قشنگ ترین هم بود و میتونم بگم شاهکار فقط.',image:`${import.meta.env.BASE_URL}media/stars/star-2/photo.jpg`,audio:`${import.meta.env.BASE_URL}media/stars/star-2/music.m4a`},
{id:'star-3',title:'اولی عکسمون',text:'اینجا من از اسوین شاهکار عصبی شده بودم و واقعا وجودت خیلی ارومم میکرد  و وقتی این عکسو گرفتیم قلبم یه جور مور موری شد',image:`${import.meta.env.BASE_URL}media/stars/star-3/photo.jpg`,audio:`${import.meta.env.BASE_URL}media/stars/star-3/music.mp3`},
{id:'star-4',title:'خوش تیپااا',text:'خیلی رندون ست شدیم و واقعا هردومون واو یعنی دقیق اسپرولیناییم.',image:`${import.meta.env.BASE_URL}media/stars/star-4/photo.jpg`,audio:`${import.meta.env.BASE_URL}media/stars/star-4/music.mp3`},
{id:'star-5',title:'دل تنگی',text:'و واقعا بعد از خدود ۱ یا ۲ هفته دوری واقغا دلم برات تنگ شده بود دقیقا به معنایه درست کلمه.',image:`${import.meta.env.BASE_URL}media/stars/star-5/photo.jpg`,audio:`${import.meta.env.BASE_URL}media/stars/star-5/music.mp3`},
{id:'star-6',title:'شیککک',text:'نمیدونم خیلی این عکسمونو دوست دارم اصلا یه خال خوش وایبیه که فقط میتونم بگم واو.',image:`${import.meta.env.BASE_URL}media/stars/star-6/photo.jpg`,audio:`${import.meta.env.BASE_URL}media/stars/star-6/music.mp3`}
];
