import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import { Footer } from "@/components/custom/footer"

export default function Home() {
  return (
    <section className="flex min-h-[86.5vh] flex-col items-center justify-center px-2 py-8 text-center">
      
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">

            {/* Navigation Links */}
            <NavigationMenu>
              <NavigationMenuList className="flex space-x-6">
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      href="https://app.shareacode.cc"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <span>App</span>
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      href="https://github.com/AstraBert/share-a-code"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <span>GitHub</span>
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>
        </div>
      </nav>
        
      <h1 className="mb-4 text-4xl font-bold sm:text-7xl">Share-a-Code</h1>
      <h2 className="text-foreground mb-8 max-w-[600px] font-bold justify-center">
        An open source platform to share your code with everyone, anytime. Effortlessly.
      </h2>
       
      <div className="flex flex-col items-center space-y-8">
        <Image 
          src={"/icon.png"} 
          alt="Share-a-code logo" 
          width={500} 
          height={500}
        />
        
        <p className="text-foreground mb-8 max-w-[600px] justify-center">
        Share-A-Code is a platform designed to <span className="font-bold">ease the process of sharing code</span> between people: it is simple and intuitive, with an <span className="font-bold">in-browser code editor</span> that allows you to write and paste code (and the instructions related to it), create new <span className="font-bold">code projects</span> and update existing ones, and share those with others using the ID associated to them! 
        </p>

        <Link href={"https://app.shareacode.cc"}>
        <Button>
          To the application!
        </Button>
        </Link>

        <Footer />
      </div>
    </section>
  )
}