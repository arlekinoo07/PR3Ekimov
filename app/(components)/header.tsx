'use client';

import { Cpu } from 'lucide-react';
import { UserPen } from 'lucide-react';
import { ChartColumn } from 'lucide-react';
import { Globe } from 'lucide-react';

import Link from "next/link"

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

export default function Header() {
    return (
        <>
            <div className="h-23.5 w-screen font-unbounded bg-black flex items-center justify-between px-10">
                <div className='flex gap-4 text-[24px] items-center text-white'>
                    <Cpu className="w-10 h-10"/>
                    <p>DevSpace Global Network</p>
                </div>
                <NavigationMenu>
                    <NavigationMenuList className=''>
                            <NavigationMenuItem className=''>
                                <NavigationMenuTrigger className='text-white bg-black  w-41.75 cursor-pointer h-20 hover:bg-black hover:text-white hover:border hover:border-white'><div className='flex flex-col items-center justify-center gap-2 '><UserPen/>Кабинет</div></NavigationMenuTrigger>
                                <NavigationMenuContent className=''>
                                    <NavigationMenuLink className='cursor-wait text-[18px] font-bold'>Валерий</NavigationMenuLink>
                                    <NavigationMenuLink className='cursor-wait text-[14px] font-light'>Никнейм</NavigationMenuLink>
                                    <NavigationMenuLink className='cursor-wait text-[14px] font-light'>Должность</NavigationMenuLink>
                                    <NavigationMenuLink className='cursor-wait text-[14px] font-light'>Краткое описание</NavigationMenuLink>
                                    <NavigationMenuLink className='cursor-wait text-[14px] font-light'>Редактировать профиль</NavigationMenuLink>
                                    <NavigationMenuLink className='cursor-wait text-[14px] font-light'>Поделиться</NavigationMenuLink>
                                    <NavigationMenuLink className='cursor-wait text-[14px] font-light'>Настройки</NavigationMenuLink>
                                </NavigationMenuContent>
                            </NavigationMenuItem>
                        <NavigationMenuItem>
                            <NavigationMenuLink className="cursor-pointer text-white w-41.75 h-20 flex flex-col items-center justify-center gap-2 hover:bg-black hover:text-white hover:border hover:border-white">
                                <ChartColumn className='text-white'/>Кабинет
                            </NavigationMenuLink>
                        </NavigationMenuItem>
                        <NavigationMenuItem className='hover:bg-black'>
                            <NavigationMenuLink className="cursor-pointer text-white w-41.75 h-20 flex flex-col items-center justify-center gap-2 hover:bg-black hover:text-white hover:border hover:border-white">
                            <Globe className='text-white group'/>Статистика
                            </NavigationMenuLink>
                        </NavigationMenuItem>
                    </NavigationMenuList>
                </NavigationMenu>
            </div>
        </>
    );
}