set -eu
printf 'Shell environment: '; uname -s
printf 'Working directory: '; pwd
mkdir -p notes
printf 'Week 2 shell practice\nHTTP server basics\n' > notes/intro.txt
printf 'File contents:\n'; cat notes/intro.txt
cp notes/intro.txt notes/copy.txt
mv notes/copy.txt notes/renamed.txt
printf 'Search result:\n'; grep -n 'HTTP' notes/intro.txt
printf 'Line count: '; wc -l < notes/intro.txt
cmp notes/intro.txt notes/renamed.txt
printf 'Files:\n'; ls -1 notes
