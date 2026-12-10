## The everyday problem

Updating an application on one server can be straightforward. Now imagine doing it for several customers: each has different settings, network rules, and ways to recover if something goes wrong. Copying files and remembering which version went where quickly becomes difficult.

At PT Sakura System Solutions, I initiated Deployee to make that coordination more explicit. It is an internal deployment system: a central place to prepare software delivery, send work to target environments, and inspect what happened.

## My part in the work

As an IT Infrastructure Intern, I have been the primary implementer of the system, working with the Development and Infrastructure teams on requirements and acceptance testing. My contribution spans the Go backend, server-agent communication, React interface, Docker integration, persistent state, and operational workflows.

The documented internal rollout covers two production servers and three deployment agents. That describes the internal usage recorded in the December CV, not a claim that every subsequent build has passed production qualification.

## Why a server and an agent

A server coordinates the work. An agent runs near the application and performs local operations. The agent initiates requests to the server, so a target does not need to expose an additional inbound management port just to receive work.

This follows a practical constraint: deployment tooling should fit the network it is given. It cannot assume that every customer will change firewall rules or allow inbound SSH access.

## Making the workflow understandable

An application definition describes what should run and the configuration it needs. A deployment connects that definition to a target environment. Operators prepare and approve changes, while the agent reports the result of local execution.

My work includes:

- explicit deployment plans and application lifecycle operations;
- environment configuration, networks, and persistent storage boundaries;
- asynchronous runtime tasks, cancellation behavior, and operation receipts;
- persistence of workflow state across service restarts;
- runtime observations, logs, and health validation;
- recovery paths and acceptance tests for failures and interrupted operations.

Keeping intent separate from observed runtime state matters. A request being accepted is not the same as the application reaching the requested state.

## The decisions changed as the system evolved

Earlier iterations explored managed blue-green deployment and automated Last Known Good recovery. The V2 scope removed managed blue-green and deferred automated LKG, keeping manual rollback and transactional recovery as the intended direction.

Those earlier ideas are part of the project’s history. They are not advertised here as current, fully qualified features. A rollback also cannot promise to reverse arbitrary writes to external systems or restore a process’s memory.

## Current evidence and limits

The latest reviewed build is **v2.1.0, 10 December 2026, snapshot3**. It is a qualification candidate focused on runtime task cancellation, persistence, and compensation boundaries.

The handoff records passing local Go, race, frontend, migration, and package checks. It also records that real Docker-host qualification, live upgrade, and browser acceptance were not performed for that candidate. Production/stable acceptance remains open.

The engineering achievement is building and iterating an internal delivery system under real operational constraints. Its current qualification boundary is part of the story, too. Client configurations, credentials, and internal operational data are kept out of this public case study.
