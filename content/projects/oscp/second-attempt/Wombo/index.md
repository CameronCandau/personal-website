---
aliases: ["/ctf/offsec-proving-grounds/offsec---proving-grounds-writeups/wombo/", "/oscp/second-attempt/wombo/", "/blog/oscp/second-attempt/wombo/"]
---
Summary from existing writeups:
- :8080 runs NodeBB which appears to be vulnerable, but isn't actually exploitable
- redis on 6379 -> https://github.com/n0b0dyCN/redis-rogue-server -> code execution as root