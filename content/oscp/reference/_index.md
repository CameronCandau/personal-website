---
aliases: ["/pentest/"]
title: OSCP Reference
layout: notes-section
listRecursive: true
listGroupByDir: true
cascade:
  # Keep aliases here because syncing replaces the imported note files.
  - aliases: ["/pentest/runbooks/active-directory/"]
    target:
      path: "/oscp/reference/runbooks/active-directory"
  - aliases: ["/pentest/runbooks/privilege-escalation/linux-privilege-escalation/"]
    target:
      path: "/oscp/reference/runbooks/privilege-escalation/linux-privilege-escalation"
  - aliases: ["/pentest/runbooks/privilege-escalation/windows-privilege-escalation/"]
    target:
      path: "/oscp/reference/runbooks/privilege-escalation/windows-privilege-escalation"
  - aliases: ["/pentest/runbooks/service-discovery/"]
    target:
      path: "/oscp/reference/runbooks/service-discovery"
  - aliases: ["/pentest/runbooks/services/135-wmimsrpc/"]
    target:
      path: "/oscp/reference/runbooks/services/135-wmi,msrpc"
  - aliases: ["/pentest/runbooks/services/139445-smb/"]
    target:
      path: "/oscp/reference/runbooks/services/139,445-smb"
  - aliases: ["/pentest/runbooks/services/1433-mssql/"]
    target:
      path: "/oscp/reference/runbooks/services/1433-mssql"
  - aliases: ["/pentest/runbooks/services/161-snmp/"]
    target:
      path: "/oscp/reference/runbooks/services/161-snmp"
  - aliases: ["/pentest/runbooks/services/2021-ftp/"]
    target:
      path: "/oscp/reference/runbooks/services/20,21-ftp"
  - aliases: ["/pentest/runbooks/services/2049-nfs/"]
    target:
      path: "/oscp/reference/runbooks/services/2049-nfs"
  - aliases: ["/pentest/runbooks/services/22-ssh/"]
    target:
      path: "/oscp/reference/runbooks/services/22-ssh"
  - aliases: ["/pentest/runbooks/services/25587-smtp/"]
    target:
      path: "/oscp/reference/runbooks/services/25,587-smtp"
  - aliases: ["/pentest/runbooks/services/3306-mysql/"]
    target:
      path: "/oscp/reference/runbooks/services/3306-mysql"
  - aliases: ["/pentest/runbooks/services/3389-rdp/"]
    target:
      path: "/oscp/reference/runbooks/services/3389-rdp"
  - aliases: ["/pentest/runbooks/services/389636-ldaps/"]
    target:
      path: "/oscp/reference/runbooks/services/389,636-ldap(s)"
  - aliases: ["/pentest/runbooks/services/53-dns/"]
    target:
      path: "/oscp/reference/runbooks/services/53-dns"
  - aliases: ["/pentest/runbooks/services/5985-5986-winrm/"]
    target:
      path: "/oscp/reference/runbooks/services/5985,-5986-winrm"
  - aliases: ["/pentest/runbooks/services/80-443-http/"]
    target:
      path: "/oscp/reference/runbooks/services/80,-443-http"
  - aliases: ["/pentest/runbooks/services/88-kerberos/"]
    target:
      path: "/oscp/reference/runbooks/services/88-kerberos"
  - aliases: ["/pentest/runbooks/shell-delivery-and-transfer/"]
    target:
      path: "/oscp/reference/runbooks/shell-delivery-and-transfer"
  - aliases: ["/pentest/runbooks/tunneling/"]
    target:
      path: "/oscp/reference/runbooks/tunneling"
  - aliases: ["/pentest/templates/ad-domain-opindex/"]
    target:
      path: "/oscp/reference/templates/ad-domain-(opindex)"
  - aliases: ["/pentest/templates/ip-hostname-opindex/"]
    target:
      path: "/oscp/reference/templates/ip-hostname-(opindex)"
  - aliases: ["/pentest/templates/note-workflow-optimizations/"]
    target:
      path: "/oscp/reference/templates/note-workflow-optimizations"
  - showDate: false
    showReadingTime: false
    showWordCount: false
    showAuthor: false
    target:
      kind: page
---

Runbooks, methodology, and note templates used during my OSCP preparation, covering service enumeration, privilege escalation, shell delivery, and organizing lab notes.

Imported from my [Pentest-Reference repo](https://github.com/CameronCandau/Pentest-Reference) and compatible with [OpIndex](https://github.com/CameronCandau/OpIndex). See the [OSCP overview and timeline](/oscp/) for how I used them.
