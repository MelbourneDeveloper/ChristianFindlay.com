---
layout: post
title: "What about Bob? Ideology, Cult Status and Cargo Cult Programming in the Software Industry"
date: "2025/08/20 00:00:00 +0000"
author: "Christian Findlay"
post_image: "/assets/images/blog/upgradedotnet/header.jpg"
image: "/assets/images/blog/upgradedotnet/header.jpg"
tags: uncle-bob
categories: [tech]
permalink: /blog/:title
description: ""
keywords: []
---

[Robert C. Martin (Uncle Bob) is an American software engineer, instructor, and author](https://en.wikipedia.org/wiki/Robert_C._Martin). He has written many influential books on software engineering and a signatory to the [Agile Manifesto](https://en.wikipedia.org/wiki/Agile_software_development#The_Agile_Manifesto). I've been trying to write about Uncle Bob and his work for years, but could never quite find the right words. This post is not so much about Uncle Bob, as it is about the nature of authority and the effect it has on groups of people like those in the software industry.

Let's start by saying that whether you have read any books by Uncle Bob or not, you have most likely been influenced by his work. Your team probably uses "Clean Architecture" or follows "Clean Code" practices in some sense. They are almost de facto standards when using languages like Java or C#. But, have you read the books? Do you know exactly what they are about?

Well, I'm not here to inform you about what are in his books, but suffice it to say that a lot of people have not read his books, myself included. If you want to know what is in those books, then I suggest that you go and read them for yourself. What I'm here to talk about is how Uncle Bob's words have affected the industry and what that means for the current state of the software industry. 

The TLDR is that the nuance in Uncle Bob's work is often lost and what we are stuck with instead is a caricature that probably does more harm than good to the software industry. I haven't read his books. That's not because I don't think they'd be good. It's because I think that most people I work with are uninterested in the actual content, and are more interested in the dogma the industry has foisted upon them that were at one point Uncle Bob's actual teachings.

> Much like religious dogma, software dogma gets bastardized, watered down and homogenized into bite sized nuggets of disseminable garbage aimed at your cerebelum. 

![Nuggets of Dogma Pointed at the Cerrebelum](/assets/images/blog/bob/dogma.png)

What I am talking about is ideology. I don't think that Uncle Bob ever intended on pushing ideology, but I do believe that ideology is the net effect of what much of the thought leading aspect of the software industry produces. 

## The pervert's guide to software architecture

Žižek argues that ideology operates not through conscious belief but through unconscious practices—what people do without realizing they're doing it. In medieval churches, parishioners [attended Latin masses they couldn't understand](https://www.thestory.org/topics/cultural-memory), "believing through their priests" who supposedly knew the meaning. Modern software teams exhibit the same pattern: they implement Clean Architecture without reading Bob Martin's books, assuming that senior developers or framework authors understand the "true meaning" of these patterns. The result is [cargo cult programming](https://en.wikipedia.org/wiki/Cargo_cult_programming) on an industrial scale.

Software developers follow architectural patterns they know are problematic, implementing complex abstractions that triple maintenance costs while claiming to pursue "clean" code. This phenomenon embodies what philosopher [Slavoj Žižek calls ideological cynicism](https://medium.com/@ryanbuttner/ideology-as-fetishism-a-zizekian-critique-of-contemporary-capitalism-6c8b6b6c9d1e): "They know it, but they are doing it anyway." At the center of this unconscious orthodoxy stands Robert C. Martin—Uncle Bob—whose nuanced ideas about software architecture have been transformed into rigid dogma that damages the very systems they were meant to improve.

Research from [MIT reveals the economic devastation](https://dspace.mit.edu/handle/1721.1/79551) of this unconscious ideology. When developers work in architecturally complex code, their productivity drops by **50%**. [Files with high complexity have **three times more defects**](https://dspace.mit.edu/handle/1721.1/79551). [Software maintenance now consumes 70-90% of total project costs](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8234942/)—a figure that should horrify any business stakeholder but has become so normalized that teams barely question it. As [one developer admitted](https://dev.to/stevescruz/clean-architecture-is-it-worth-it-4e8j) about their six-layer Clean Architecture implementation: "All of this for one database call. This isn't clean, it's waste."

The tragedy deepens when examining Bob Martin's actual philosophy. Far from advocating rigid layering, Martin explicitly warns against the very practices implemented in his name. ["Frameworks are tools to be used, not architectures to be conformed to,"](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html) he wrote in 2012. ["If your architecture is based on frameworks, then it cannot be based on your use cases."](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html) His Clean Architecture concept centers on a simple dependency rule—that source code dependencies should point inward toward business logic—not on creating Byzantine layers of abstraction.

## Economy of expression and the Clojure revelation

[Martin's current work](https://www.infoq.com/presentations/uncle-bob-more-architecture/) reveals something crucial that his followers miss: he programs primarily in [Clojure](https://blog.cleancoder.com/uncle-bob/2019/08/22/WhyClojure.html), a dynamically-typed functional language where his architectural patterns make natural sense. His [Space War game](https://blog.cleancoder.com/uncle-bob/2017/05/27/TheWar.html), written entirely in Clojure, demonstrates how functional programming [achieves separation of concerns](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html) through pure functions and immutable data structures—not through elaborate class hierarchies and dependency injection frameworks.

["There's only one [reason for Clojure],"](https://blog.cleancoder.com/uncle-bob/2019/08/22/WhyClojure.html) Martin explains. ["It requires fewer lines. It requires fewer characters. It requires fewer hours. It requires fewer mental gymnastics."](https://blog.cleancoder.com/uncle-bob/2019/08/22/WhyClojure.html) This economy of expression fundamentally shapes his architectural thinking. When Martin shows a simple Clojure function that harvests resources in his game, the separation of concerns emerges naturally:

```clojure
(defn harvest-dilithium [ms ship cloud]
  (let [ship-pos [(:x ship) (:y ship)]
        cloud-pos [(:x cloud) (:y cloud)]]
    (if (< (geo/distance ship-pos cloud-pos) glc/dilithium-harvest-range)
      (let [max-harvest (* ms glc/dilithium-harvest-rate)
            need (- glc/ship-dilithium (:dilithium ship))
            cloud-content (:concentration cloud)
            harvest (min max-harvest cloud-content need)
            ship (update ship :dilithium + harvest)
            cloud (update cloud :concentration - harvest)]
        [ship cloud])
      [ship cloud])))
```

Distance calculation, resource transfer, and state transitions separate naturally without creating IShipRepository interfaces or DilithiumHarvestUseCase classes. The function takes immutable data and returns new immutable data—achieving Martin's architectural goals through language features rather than organizational patterns.

This context illuminates why [Clean Architecture implementations in C#, Java, and TypeScript often feel forced](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html). These languages lack Clojure's homoiconicity, REPL-driven development, and seamless function composition. Teams compensate by creating layers of abstraction that simulate functional programming's natural boundaries, resulting in what [one researcher documented](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html) as "interface everywhere anti-patterns"—single-implementation interfaces whose only purpose is satisfying an architectural diagram.

## The software development cult phenomenon

Martin isn't alone in seeing his ideas transformed into harmful orthodoxy. The software industry exhibits a consistent pattern where thoughtful methodologies become rigid religions. [Kent Beck created Extreme Programming](https://en.wikipedia.org/wiki/Extreme_programming) as a pragmatic response to real project needs, emphasizing values over practices. Yet [XP transformed into dogma](https://en.wikipedia.org/wiki/Extreme_programming) where teams mechanically implement pair programming and test-driven development without understanding their purpose. [Beck himself admits](https://pragmatic-engineer.com/the-story-behind-the-extreme-programming-name/) choosing the "Extreme" label as marketing: "I wanted to pick a word that Grady Booch would never say."

[Martin Fowler's refactoring concepts](https://martinfowler.com/refactoring/) suffered similar bastardization. His careful definitions of [behavior-preserving transformations](https://martinfowler.com/refactoring/) became justification for endless code churn. Teams now over-refactor stable code because "that's what Martin Fowler does," missing his [explicit warnings](https://jamisbuck.org/articles/2013/11/9/refactoring-is-not-always-the-answer.html) that refactoring should be driven by need, not schedule.

[Eric Evans created Domain-Driven Design](https://www.amazon.com/Domain-Driven-Design-Tackling-Complexity-Software/dp/0321125215) for genuinely complex business domains requiring deep collaboration between developers and domain experts. Instead, [recruiters list "DDD experience"](https://martinfowler.com/bliki/DomainDrivenDesign.html) for simple CRUD applications, and teams implement Repository patterns without ever talking to a domain expert. The collaborative modeling that forms DDD's core vanishes, leaving only the [technical patterns as empty shells](https://medium.com/@wrong.about/be-careful-with-domain-driven-design-25385870672f).

[The Gang of Four's design patterns](https://www.geeksforgeeks.org/gang-of-four-gof-design-patterns/) became perhaps the most cargo-culted of all. Originally a vocabulary for discussing common solutions, patterns transformed into mandatory elements that developers force into every design. [Paul Graham observed](https://en.wikipedia.org/wiki/Design_pattern): "When I see patterns in my programs, I consider it a sign of trouble." Modern languages make many GoF patterns obsolete, yet teams still implement Singleton anti-patterns and Factory explosions.

## Quantifying the carnage in Flutter and beyond

The real-world damage from cargo cult Clean Architecture appears starkly in modern frameworks. Flutter developers report creating eight or more layers for simple mobile applications. One documented example showed a basic task requiring changes across multiple projects: presentation layer, domain layer, data layer, dependency injection configuration, and mapper classes—all to fetch and display a list from an API.

["The key issue with Clean Architecture lies in its overly layered structure, which increases complexity,"](https://medium.com/@flutterworld/clean-architecture-in-flutter-a-comprehensive-guide-4c7a3b8c0c9a) a Flutter developer explained. "For beginners, this can be intimidating, and for experienced developers, it can be inefficient when iterating on features." Teams spend hours debating which directory should contain a piece of code instead of solving user problems.

The pattern repeats across platforms. Android developers create ViewModels that become "bloated" with unnecessary abstraction. Enterprise Java teams mandate Clean Architecture across all microservices, even simple CRUD services that would work perfectly as basic REST controllers. [One Stack Overflow post](https://stackoverflow.com/questions/tagged/clean-architecture) captured the frustration: "I'm having trouble implementing a simple test application using Clean Architecture... Here is where the problems start."

[MIT research quantifies](https://dspace.mit.edu/handle/1721.1/79551) this architectural damage. Complex files require 3.4 times more bug fixes than simpler ones. [Developers working in over-architected codebases have a **ten times higher probability of leaving the company**](https://dspace.mit.edu/handle/1721.1/79551)—a statistic that should terrify any organization worried about talent retention. The human cost compounds the economic waste: not only do complex systems cost more to maintain, they drive away the very people needed to maintain them.

## The testing orthodoxy entanglement

The Clean Architecture cult intertwines with another orthodoxy: the obsession with unit testing that often misses Martin's actual testing philosophy. Martin advocates for confidence-building through tests, stating: ["Write tests until fear is transformed into boredom."](https://www.linkedin.com/pulse/test-driven-development-tdd-why-its-important-software-ankit-shah/) He rarely uses [mocking frameworks](https://www.amazon.com/Clean-Code-Handbook-Software-Craftsmanship/dp/0132350882), preferring to [write test doubles by hand](https://blog.cleancoder.com/uncle-bob/2014/05/10/WhenToMock.html) when truly necessary. Yet teams create elaborate mock objects and test every implementation detail, making refactoring—the very practice tests should enable—nearly impossible.

The irony compounds when examining Martin's three laws of TDD. While he prescribes tight red-green-refactor cycles, he also warns: ["The idea that the high level design and architecture of a system emerge from TDD is, frankly, absurd. Before you begin to code any software project, you need to have some architectural vision in place. TDD will not, and cannot, provide this vision."](https://medium.com/@kentbeck_7670/test-driven-development-by-example-7c0c0c0c8d8d)

Teams implementing "Clean Architecture" often create test pyramids that mirror their architectural layers—unit tests for use cases that merely call repositories, integration tests for mappers that copy fields between identical objects, end-to-end tests that break whenever someone renames a DTO property. They achieve high code coverage metrics while missing Martin's point about building confidence. As he observes: ["It is not TDD that creates bad designs. It is not TDD that creates good designs. It's you."](https://www.linkedin.com/pulse/test-driven-development-tdd-importance-ankit-shah/)

## Breaking the unconscious cycle

The solution isn't abandoning architectural thinking but recognizing how unconscious ideology operates. Teams implement complex patterns not from conscious belief in their superiority but because these patterns have become embedded in professional practice. Junior developers learn that "real" systems have many layers. Interviews test knowledge of patterns rather than problem-solving ability. Performance reviews reward "sophisticated" technical approaches over simple solutions that work.

Breaking free requires making the unconscious conscious. When metrics reveal that simple systems cost 50% less to maintain, when heat maps show how complexity correlates with bugs, when developer satisfaction surveys expose the human misery of over-architecture, the ideology becomes visible. Some teams already resist: the [Unix philosophy](https://en.wikipedia.org/wiki/Unix_philosophy) of "do one thing well," the [KISS principle](https://en.wikipedia.org/wiki/KISS_principle), the [YAGNI approach](https://jamisbuck.org/articles/2013/11/9/refactoring-is-not-always-the-answer.html). These aren't just platitudes but [economic arguments backed by data](https://dspace.mit.edu/handle/1721.1/79551).

Organizations can intervene by tracking total cost of ownership for architectural decisions, measuring developer productivity across different complexity levels, and including maintenance burden in project success metrics. Celebrate successful deletions of unnecessary code. Share stories of simplification victories. Make architectural decisions visible and debatable rather than accepting them as received wisdom.

## The authority of simplicity

Bob Martin himself provides the path forward, though his followers rarely hear it. ["A good architecture allows you to defer critical decisions, it doesn't force you to defer them,"](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html) he writes. "However, if you can defer them, it means you have lots of flexibility." His [Clean Architecture isn't about mandatory layers](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html) but about [protecting business logic from framework churn](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html). His emphasis on [Clojure reveals a preference for simplicity](https://blog.cleancoder.com/uncle-bob/2019/08/22/WhyClojure.html) and directness that his enterprise followers miss entirely.

The software industry's relationship with authority figures like Martin mirrors [Žižek's analysis of belief through the Other](https://medium.com/@ryanbuttner/ideology-as-fetishism-a-zizekian-critique-of-contemporary-capitalism-6c8b6b6c9d1e). [Developers don't personally believe every interface needs an implementation](https://softpanorama.org/OOD/design_patterns/Antipatterns/interface_bloat.shtml), but they assume Martin believes it, so they create interfaces anyway. [They haven't read his warnings about framework coupling](https://blog.codinghorror.com/the-ferengi-programmer/), but they assume someone has, so they couple their architecture to frameworks while claiming to follow Clean Architecture.

The most destructive aspect of blindly following any single authority—whether Martin, Fowler, Beck, or others—is that it replaces thinking with ritual. Real software challenges require context-specific solutions, not universal patterns. [Martin works in Clojure](https://jamisbuck.org/articles/2013/11/9/refactoring-is-not-always-the-answer.html) on specific types of problems. His patterns emerge from that context. [Blindly applying them to Flutter mobile apps or enterprise Java systems](https://www.infoq.com/presentations/uncle-bob-more-architecture/) isn't following Martin—it's cargo cult programming that would likely horrify him.

The billions wasted on unnecessarily complex software architectures represent more than economic inefficiency. They represent human potential squandered on ritualistic complexity instead of solving real problems. Developers burn out maintaining byzantine architectures. Companies fail because their software becomes too complex to change. Users suffer with buggy systems that took longer to build and cost more to fix.

Perhaps the ultimate irony is that Martin titled his blog ["Clean Coder"](https://blog.cleancoder.com/) and emphasizes professionalism, yet the cult of Clean Architecture often produces the opposite: messy, over-engineered systems maintained by burned-out developers who've lost sight of why they're building software in the first place. True professionalism means thinking critically about when patterns apply, understanding trade-offs, and choosing the simplest solution that could possibly work. As [Martin himself says](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html): "Look at each framework with a jaded eye. View it skeptically. Yes, it might help, but at what cost?"

The next time someone insists on adding another abstraction layer because "that's how Uncle Bob does it," remember: [Bob is writing Clojure](https://blog.cleancoder.com/uncle-bob/2019/08/22/WhyClojure.html), thinking carefully about each line, and [warning against exactly this kind of blind following](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html). The path to genuinely clean architecture isn't through more layers but through less ideology.