// Integration tests for @mailchimp-dev/mailchimp-marketing.
//
// These tests install the packed SDK (see ../run.sh) and make real requests to
// https://api.mailchimp.com. They run in order because later steps use IDs from
// earlier ones, and they clean up the member and contact they create.

import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { after, before, describe, test } from "node:test";

import { MailchimpClient } from "@mailchimp-dev/mailchimp-marketing";

const token = process.env.MAILCHIMP_MARKETING_INTEGRATION_TEST_TOKEN;
const baseEmail = process.env.MAILCHIMP_MARKETING_INTEGRATION_TEST_EMAIL;

if (!token || !baseEmail) {
    throw new Error("MAILCHIMP_MARKETING_INTEGRATION_TEST_TOKEN and MAILCHIMP_MARKETING_INTEGRATION_TEST_EMAIL must be set");
}

// Tag each run's addresses so parallel or repeated runs never collide.
const runId = process.env.GITHUB_RUN_ID
    ? `${process.env.GITHUB_RUN_ID}-${process.env.GITHUB_RUN_ATTEMPT ?? "1"}`
    : String(Date.now());

function taggedEmail(tag) {
    const [local, domain] = baseEmail.split("@");
    return `${local}+typescript-${tag}-${runId}@${domain}`.toLowerCase();
}

function subscriberHash(email) {
    return createHash("md5").update(email.toLowerCase()).digest("hex");
}

describe("Mailchimp Marketing API", () => {
    const client = new MailchimpClient({ token });

    const memberEmail = taggedEmail("member");
    const contactEmail = taggedEmail("contact");

    // An audience's ID is the same as its list's ID.
    let listId;
    let contactId;
    let memberCreated = false;
    let memberDeleted = false;
    let contactForgotten = false;

    before(() => {
        console.log(`Member: ${memberEmail}`);
        console.log(`Contact: ${contactEmail}`);
    });

    // If a step fails partway through, still remove what this run created.
    after(async () => {
        if (contactId && !contactForgotten) {
            await client.audiences
                .postAudiencesContactsActionsForget({ audienceId: listId, contactId })
                .catch((error) => console.error(`Cleanup: forgetting the contact failed: ${error}`));
        }
        if (memberCreated && !memberDeleted) {
            await client.lists
                .createMemberActionDeletePermanent({ listId, subscriberHash: subscriberHash(memberEmail) })
                .catch((error) => console.error(`Cleanup: deleting the member failed: ${error}`));
        }
    });

    test("GET /3.0/ping", async () => {
        const response = await client.ping.list();
        assert.ok(response.healthStatus, "ping returned no health_status");
    });

    test("GET /3.0/lists, creating a list if there are none", async () => {
        const page = await client.lists.list({ count: 1 });
        const first = page.data[0];

        if (first?.id) {
            listId = first.id;
            return;
        }

        const [local, domain] = baseEmail.split("@");
        const created = await client.lists.create({
            name: "SDK integration tests",
            contact: {
                company: "Mailchimp",
                address1: "405 N Angier Ave NE",
                city: "Atlanta",
                state: "GA",
                zip: "30308",
                country: "US",
            },
            permissionReminder: "You are receiving this because this address is used for SDK integration tests.",
            campaignDefaults: {
                fromName: "Mailchimp SDK integration tests",
                fromEmail: `${local}@${domain}`,
                subject: "SDK integration tests",
                language: "en",
            },
            emailTypeOption: false,
        });
        assert.ok(created.id, "creating a list returned no id");
        listId = created.id;
    });

    test("GET /3.0/lists/{list_id}", async () => {
        const list = await client.lists.get({ listId });
        assert.equal(list.id, listId);
    });

    test("POST /3.0/lists/{list_id}/members", async () => {
        const member = await client.lists.createMember({
            listId,
            emailAddress: memberEmail,
            status: "subscribed",
        });
        memberCreated = true;
        assert.equal(member.emailAddress?.toLowerCase(), memberEmail);
        assert.equal(member.status, "subscribed");
    });

    test("POST /3.0/audiences/{audience_id}/contacts", async () => {
        const contact = await client.audiences.createAudienceContact({
            audienceId: listId,
            emailChannel: {
                email: contactEmail,
                marketingConsent: { status: "confirmed" },
            },
        });
        assert.ok(contact.id, "creating a contact returned no id");
        contactId = contact.id;
    });

    test("GET /3.0/audiences/{audience_id}/contacts/{contact_id} has source API - Generic", async () => {
        const contact = await client.audiences.getAudienceContact({ audienceId: listId, contactId });
        assert.equal(contact.id, contactId);
        assert.equal(contact.source?.name, "API - Generic");
    });

    test("PATCH /3.0/audiences/{audience_id}/contacts/{contact_id} sets FNAME", async () => {
        const contact = await client.audiences.patchAudienceContact({
            audienceId: listId,
            contactId,
            mergeFields: { FNAME: "Freddie" },
        });
        assert.equal(contact.mergeFields?.FNAME, "Freddie");
    });

    test("POST /3.0/audiences/{audience_id}/contacts/{contact_id}/actions/forget", async () => {
        await client.audiences.postAudiencesContactsActionsForget({ audienceId: listId, contactId });
        contactForgotten = true;
    });

    test("POST /3.0/lists/{list_id}/members/{subscriber_hash}/actions/delete-permanent", async () => {
        await client.lists.createMemberActionDeletePermanent({
            listId,
            subscriberHash: subscriberHash(memberEmail),
        });
        memberDeleted = true;
    });

    test("GET /3.0/batches", async () => {
        const page = await client.batches.list({ count: 1 });
        assert.ok(Array.isArray(page.data));
    });

    test("GET /3.0/ecommerce/stores", async () => {
        const page = await client.ecommerce.listStores({ count: 1 });
        assert.ok(Array.isArray(page.data));
    });
});
