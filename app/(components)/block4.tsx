import { Globe } from 'lucide-react';
import { Mail } from 'lucide-react';
import { Network } from 'lucide-react';
import { Send } from 'lucide-react';

export default function Block4(){
    return(
        <>
            <div className='flex flex-col gap-8 pb-10'>
                <h2 className="text-[24px] font-bold pl-20 pt-20">Контакная информация</h2>
                <div className='flex gap-8 items-center justify-center'>
                    <div className='flex gap-2'>
                        <Mail/>
                        <p> alexey.smirnov@email.com</p>
                    </div>
                    <div className='flex gap-2'>
                        <Network/>
                        <p>www.alexeysmirnov.com</p>
                    </div>
                    <div className='flex gap-2'>
                        <Send/>
                        <p> Telegram: @alexey_smirnov</p>
                    </div>
                    <div className='flex gap-2'>
                        <Globe/>
                        <p> Дата регистрации: 12 марта 2018 года</p>
                    </div>
                </div>
            </div>
        </>
    );
}