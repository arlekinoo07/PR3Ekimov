import { Cpu } from 'lucide-react';
import Image from 'next/image'

export default function Footer(){
    return(
        <>
            <div className="h-40 bg-black text-white items-center justify-between flex px-20">
                <div className="flex flex-col gap-4">
                    <div className="text-[#FFFFFFB2] flex gap-12">
                        <p>О нас</p>
                        <p>Поддержка</p>
                        <p>Блог</p>
                        <p>Вакансии</p>
                    </div>
                    <div className="text-[#FFFFFFB2] flex gap-6">
                        <p>Конфиденциальность</p>
                        <p>Условия использования</p>
                    </div>
                </div>
                <div className='flex flex-col items-end'>
                    <div className='flex gap-4 text-[24px] items-center text-white'>
                        <Cpu className="w-10 h-10"/>
                        <p>DevSpace Global Network</p>
                    </div>
                    <p className='text-[#FFFFFF99] text-end'>© 2026 DevSpace Global Network</p>
                    <div className='flex gap-4 items-center justify-center'>
                        <Image src="/max.png" alt="social" priority width={60} height={17} className='pt-2'></Image>
                        <Image src="/telega.png" alt="social" priority width={30} height={30} className='pt-2'></Image>
                        <Image src="/vk.png" alt="social" priority width={44} height={30} className='pt-2'></Image>
                    </div>
                </div>
            </div>
        </>
    );
}