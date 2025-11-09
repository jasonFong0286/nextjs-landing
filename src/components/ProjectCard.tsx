import React from 'react'

type Props = {
    title       : string;
    description : string;
    tags?       : string[];
    href?       : string;
}

export default function ProjectCard({ title, description, tags, href } : Props){
    return (
        <article className="border rounded-lg p-4 hover:shadow-md transition">
            <h3 className="font-semibold">{title}</h3>
            <p className="text-sm text-slate-600 my-2">{description}</p>
            <div className="flex gap-2 flex-wrap text-xs">\
                {tags?.map(t => (
                    <span key={t} className="px-2 py-1 border rounded">{t}</span>
                ))}
            </div>
            {href && <a className="text-sm mt-3 inline-block" href={href}>View →</a>}
        </article>
    )
}