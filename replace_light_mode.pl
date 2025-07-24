#!/usr/bin/perl

use strict;
use warnings;
use File::Find;

my @files;
find(sub { push @files, $File::Find::name if -f && /\.tsx$/ }, 'components', 'App.tsx');

foreach my $file (@files) {
    local @ARGV = ($file);
    local $^I = ''; # in-place edit
    while (<>) {
        # Backgrounds
        s/(?<!dark:)bg-zinc-50\b/bg-stone-50/g;
        s/(?<!dark:)bg-zinc-100\b/bg-stone-100/g;
        
        # Borders
        s/(?<!dark:)border-zinc-100\b/border-stone-100/g;
        s/(?<!dark:)border-zinc-200\b/border-stone-200/g;
        s/(?<!dark:)border-zinc-300\b/border-stone-300/g;
        
        # Text
        s/(?<!dark:)text-zinc-900\b/text-stone-800/g;
        s/(?<!dark:)text-zinc-800\b/text-stone-700/g;
        s/(?<!dark:)text-zinc-700\b/text-stone-600/g;
        s/(?<!dark:)text-zinc-600\b/text-stone-500/g;
        s/(?<!dark:)text-zinc-500\b/text-stone-400/g;

        # Gradients
        s/(?<!dark:)from-purple-600\b/from-rose-400/g;
        s/(?<!dark:)to-pink-500\b/to-orange-300/g;

        # Primary Colors
        s/(?<!dark:)text-purple-600\b/text-rose-500/g;
        s/(?<!dark:)text-purple-500\b/text-rose-400/g;
        s/(?<!dark:)bg-purple-600\b/bg-rose-500/g;
        s/(?<!dark:)bg-purple-500\b/bg-rose-400/g;
        s/(?<!dark:)bg-purple-100\b/bg-rose-100/g;
        s/(?<!dark:)bg-purple-50\b/bg-rose-50/g;
        s/(?<!dark:)border-purple-200\b/border-rose-200/g;
        s/(?<!dark:)border-purple-500\b/border-rose-400/g;
        s/(?<!dark:)ring-purple-500\b/ring-rose-400/g;
        
        print;
    }
}
