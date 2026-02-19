import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

export default function LabelDemo() {
  return (
    <div className="mx-20 flex flex-col gap-10 pt-10">
        <h2 className="text-[24px] font-bold">Навыки</h2>
        <div className="flex">
            <div className="flex flex-col gap-2 w-50">
                <div className="flex gap-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms">Веб разработка</Label>
                </div>
                <div className="flex gap-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms">Фронтенд</Label>
                </div>
                <div className="flex gap-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms">Бэкенд</Label>
                </div>
            </div>
            <div className="flex flex-col gap-2 w-50">
                <div className="flex gap-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms">БД</Label>
                </div>
                <div className="flex gap-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms">UX/UI</Label>
                </div>
                <div className="flex gap-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms">Граф. Дизайн</Label>
                </div>
            </div>
            <div className="flex flex-col gap-2 w-50">
                <div className="flex gap-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms">SEO аналитика</Label>
                </div>
                <div className="flex gap-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms">Работа с API</Label>
                </div>
                <div className="flex gap-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms">Защита данных</Label>
                </div>
            </div>
            <div className="flex flex-col gap-2 w-50">
                <div className="flex gap-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms">Тестирование</Label>
                </div>
                <div className="flex gap-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms">Видеомонтаж</Label>
                </div>
                <div className="flex gap-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms">Анимация</Label>
                </div>
            </div>
            <div className="flex flex-col gap-2 w-50">
                <div className="flex gap-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms">Photoshop</Label>
                </div>
                <div className="flex gap-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms">Illustrator</Label>
                </div>
                <div className="flex gap-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms">Figma</Label>
                </div>
            </div>
            <div className="flex flex-col gap-2 w-50">
                <div className="flex gap-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms">HTML</Label>
                </div>
                <div className="flex gap-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms">React</Label>
                </div>
                <div className="flex gap-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms">Node.js</Label>
                </div>
            </div>
            <div className="flex flex-col gap-2 w-50">
                <div className="flex gap-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms">Python</Label>
                </div>
                <div className="flex gap-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms">Git</Label>
                </div>
                <div className="flex gap-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms">Agile</Label>
                </div>
            </div>
        </div>
    </div>
  )
}
