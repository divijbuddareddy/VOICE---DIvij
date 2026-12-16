"use client";

import { ArrowRight, Brain, Play, Workflow, Wrench } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/lib/auth';

const WALKTHROUGH_STEPS = [
    {
        step: 1,
        title: "Configure AI Models",
        description: "Add your LLM, Speech-to-Text (STT), and Text-to-Speech (TTS) provider keys so your agent can listen, think, and speak.",
        href: "/model-configurations",
        cta: "Go to Models",
        icon: Brain,
    },
    {
        step: 2,
        title: "Create Tools",
        description: "Set up reusable actions like External HTTP APIs, Calculator, End Call, Transfer Call, or MCP Servers for your agent to call.",
        href: "/tools",
        cta: "Go to Tools",
        icon: Wrench,
    },
    {
        step: 3,
        title: "Build Your Voice Agent",
        description: "Create a workflow, write your agent prompt, attach your tools to the agent node, and save.",
        href: "/workflow",
        cta: "Go to Voice Agents",
        icon: Workflow,
    },
    {
        step: 4,
        title: "Test & Review Runs",
        description: "Test your agent in the workflow editor and inspect transcripts, tool calls, and recordings.",
        href: "/usage",
        cta: "View Agent Runs",
        icon: Play,
    },
];

export default function OverviewPage() {
    const { user, provider } = useAuth();
    const isOSSMode = provider !== 'stack';

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="max-w-4xl mx-auto space-y-8">
                {/* Welcome Card */}
                <Card className="border-l-4 border-l-primary bg-gradient-to-r from-emerald-50/90 to-white dark:from-emerald-950/30 dark:to-card">
                    <CardHeader>
                        <CardTitle className="text-3xl">
                            {isOSSMode ? (
                                "Welcome to Voice AI Agent Builder"
                            ) : (
                                `Welcome${user?.displayName ? `, ${user.displayName.split(' ')[0]}` : ''}!`
                            )}
                        </CardTitle>
                        <CardDescription className="text-lg mt-2">
                            {isOSSMode ? (
                                <>
                                    Build, deploy, and manage conversational voice AI agents.
                                </>
                            ) : (
                                "Get started with building voice AI workflows"
                            )}
                        </CardDescription>
                    </CardHeader>
                </Card>

                {/* New User Walkthrough */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-xl">Getting Started Walkthrough</CardTitle>
                        <CardDescription>
                            Follow these 4 steps to go from setup to a working voice AI agent with tools.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {WALKTHROUGH_STEPS.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <div
                                        key={item.step}
                                        className="flex flex-col justify-between rounded-xl border border-border bg-muted/40 p-4 transition-colors hover:bg-accent/50"
                                    >
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2.5">
                                                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                                                    {item.step}
                                                </span>
                                                <Icon className="h-4 w-4 text-primary shrink-0" />
                                                <h4 className="font-semibold text-foreground">{item.title}</h4>
                                            </div>
                                            <p className="text-sm text-muted-foreground leading-relaxed">
                                                {item.description}
                                            </p>
                                        </div>
                                        <div className="mt-4">
                                            <Button asChild size="sm" variant="outline" className="border-primary/50 text-foreground hover:bg-accent">
                                                <Link href={item.href} className="inline-flex items-center gap-1.5">
                                                    {item.cta}
                                                    <ArrowRight className="h-3.5 w-3.5" />
                                                </Link>
                                            </Button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </CardContent>
                </Card>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Create and Manage your Voice Agents</CardTitle>
                            <CardDescription>
                                Build powerful AI Voice Agents with our visual editor
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Button asChild>
                                <Link href="/workflow">
                                    Go to Agents
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Configure Services</CardTitle>
                            <CardDescription>
                                Set up your AI services like LLM, TTS, and STT providers
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Button asChild variant="outline" className="border-primary/50 text-foreground hover:bg-accent">
                                <Link href="/model-configurations">
                                    Configure Models
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
