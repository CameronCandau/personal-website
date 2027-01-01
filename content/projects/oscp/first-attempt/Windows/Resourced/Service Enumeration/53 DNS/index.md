---
aliases: ["/ctf/archive/offsec---proving-grounds-writeups/windows/resourced/service-enumeration/53-dns/", "/oscp/first-attempt/windows/resourced/service-enumeration/53-dns/", "/blog/oscp/first-attempt/windows/resourced/service-enumeration/53-dns/"]
---
# DNS Reverse Lookup

Timed out.

We know FQDN is  ResourceDC.resourced.local from [[projects/oscp/first-attempt/Windows/Resourced/Service Discovery|Service Discovery]] nmap script for enumerating RDP.

# Asynchronous Full Transfer (Zone Transfer)

```
dig @ResourceDC.resourced.local -t AXFR ResourceDC.resourced.local
```

Failed. Nothing much here, so we'll move on.

# Continue: [[projects/oscp/first-attempt/Windows/Resourced/Service Enumeration/389,636 LDAP(S)|389,636 LDAP(S)]]