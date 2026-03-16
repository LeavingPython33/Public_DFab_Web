import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Linkedin, Twitter, Github, Globe, Instagram, Mail } from 'lucide-react'

// Define the mapping outside the component to prevent re-renders
const ICONS: Record<string, React.ElementType> = {
  linkedin: Linkedin,
  twitter: Twitter,
  github: Github,
  instagram: Instagram,
  email: Mail,
  default: Globe,
}

interface TeamMember {
  name: string
  position: string
  image: {
    url: string
    alt: string
  }
  socialLinks?: {
    platform: string
    url: string
  }[]
}

export const TeamBlock: React.FC<{ title: string; subtitle?: string; members: TeamMember[] }> = ({ 
  title, 
  subtitle, 
  members 
}) => {
  return (
    <section className="py-8">
      <div className="flex flex-col w-full px-4">
        <div className="max-w-2xl w-full mx-auto mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">{title}</h2>
          {subtitle && <p className="text-lg text-muted-foreground">{subtitle}</p>}
        </div>

        <div className="grid grid-cols-4 lg:grid-cols-12 gap-16 mx-4 lg:mx-12">
          {members?.map((member, index) => (
            <div key={index} className="col-span-4 group flex flex-col items-center text-center bg-primary/40 shadow-lg rounded-xl pt-12 pb-12 transition-all">
              <div className="relative w-64 h-64 mb-6 overflow-hidden rounded-full ring-2 ring-transparent group-hover:ring-primary/20 transition-all">
                <Image
                  src={member.image.url}
                  alt={member.image.alt || member.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <h3 className="text-xl text-white font-semibold mb-1">{member.name}</h3>
              <p className="text-sm text-muted-foreground font-medium mb-4 uppercase tracking-wider">
                {member.position}
              </p>

              <div className="flex gap-4">
                {member.socialLinks?.map((social, sIndex) => {
                  // Dynamically select the icon based on the platform string
                  const IconComponent = ICONS[social.platform.toLowerCase()] || ICONS.default
                  
                  return (
                    <Link
                      key={sIndex}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-primary text-white hover:bg-secondary transition-all"
                      aria-label={`${member.name}'s ${social.platform}`}
                    >
                      <IconComponent size={18} strokeWidth={2} />
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}