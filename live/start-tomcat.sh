#!/usr/bin/env bash
set -euo pipefail
oscar_document_root=/var/lib/CarlosDocument/carlos
mkdir -p "$oscar_document_root"/{document,eform/images,billing/download,billing/invoices,form/records,incomingdocs,export,onEDTDocs/inbox,onEDTDocs/outbox,onEDTDocs/sent,onEDTDocs/archive}
# Reuse the upstream synthetic documents; preserve edits in the persistent volume.
cp -n /db-data/documents/* "$oscar_document_root/document/"
cp -n /db-data/hrm/*.xml* "$oscar_document_root/document/"
exec /usr/local/tomcat/bin/catalina.sh run
