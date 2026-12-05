---
title: "Week 11 Worklog"
date: 2026-11-30
weight: 11
chapter: false
pre: " <b> 1.11. </b> "
aliases: ["/1-worklog/week-11/"]
---

Period: 30/11/2026 to 06/12/2026.

### Week 11 objectives:

- Complete the FLASHRUSH Workshop in my individual report, focusing on the assigned Lambda, API Gateway and S3 sections.
- Learn AI, Machine Learning and Generative AI; distinguish AWS AI service groups by their inputs and required outputs.
- Learn text, speech, image and document processing services through small practical exercises.
- Explore Amazon Bedrock, SageMaker AI, RAG, fine-tuning and agents; check permissions, quotas, costs and output quality before deployment.

### Tasks to implement this week:

The table records the week's schedule; future dates are not confirmation of completed work.

| Day | Task | Start date | Completion date | Reference |
| --- | --- | --- | --- | --- |
| Monday | Visit the office, revise and complete the FLASHRUSH Workshop in my individual report; review the assigned Lambda, API Gateway and S3 sections. | 30/11/2026 | 30/11/2026 | [FLASHRUSH Workshop]({{< relref "/5-Workshop/" >}}), [project source code](https://github.com/kinnynee/FLASHRUSH-Serverless-Flash-Sale) |
| Tuesday | Visit the office and learn AI, ML, Deep Learning and Generative AI; classify AWS services by use case. Run small Translate, Polly, Comprehend, Rekognition, Transcribe and Textract exercises to observe inputs and outputs. | 01/12/2026 | 01/12/2026 | [AI and ML on AWS](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/machine-learning.html), [Amazon Translate](https://docs.aws.amazon.com/translate/latest/dg/what-is.html) |
| Wednesday | Explore the audio → text → translation → speech pipeline and how Transcribe, Translate and Polly work together. Distinguish sentiment analysis from text generation; review Rekognition and Textract limitations. | 02/12/2026 | 02/12/2026 | [Transcribe](https://docs.aws.amazon.com/transcribe/latest/dg/what-is.html), [Polly](https://docs.aws.amazon.com/polly/latest/dg/what-is.html), [Comprehend](https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html), [Textract](https://docs.aws.amazon.com/textract/latest/dg/what-is.html) |
| Thursday | Learn foundation models, prompts, tokens and inference in Bedrock; compare SageMaker AI's role. Distinguish RAG, fine-tuning and agents by how they use data, weights and tools. | 03/12/2026 | 03/12/2026 | [Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html), [SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html), [Knowledge Bases and RAG](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html) |
| Friday | Check permissions, quotas and Billing; make a bounded Bedrock attempt and submit an AWS Support case for the access error. Run local RAG, ML lifecycle and read-only agent exercises; evaluate results before considering fine-tuning. | 04/12/2026 | 04/12/2026 | [Model access](https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html), [Quotas](https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html), [Billing](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/getting-viewing-bill.html) |
| Saturday | Explore the RAG stages: preparing documents, chunking, retrieval and providing context to the model. Review missed RAG cases, compare retrieved sources with selected evidence, test questions with missing information and check citations. | 05/12/2026 | 05/12/2026 | [How Knowledge Bases work](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html), [Testing a Knowledge Base](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-test.html) |
| Sunday | Review the ML workflow through the Iris exercise: train/test splitting, baseline comparison, evaluation and model saving. Check prerequisites for moving the exercise to SageMaker; revisit when fine-tuning is appropriate and how agent tools are restricted. Review results and remaining errors, then update the Worklog. | 06/12/2026 | 06/12/2026 | [SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html), [Model evaluation](https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-model-validation.html), [AgentCore](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html) |

### Week 11 achievements:

After completing the Workshop section, I moved on to exploring AI on AWS. I started by identifying the problem to solve, selecting a service, reading its input requirements and checking the output with small samples. These exercises helped me distinguish specialized AI services, generative models and model-training workflows.

#### 1. Completed the assigned Workshop sections

I reviewed the Lambda, API Gateway and S3 content in the FLASHRUSH Workshop and connected deployment instructions to testing, monitoring and cleanup. The Workshop materials include the documentation website, application website, video and repository so readers can open each component.

Detailed deployment steps are available in the [FLASHRUSH Workshop]({{< relref "/5-Workshop/" >}}); the [Workshop overview]({{< relref "/5-Workshop/5.1-Workshop-overview/" >}}) contains the application and demo video links.

![Live FLASHRUSH website served through CloudFront](/images/week-11-ai/flashrush-live.png)

*Direct screenshot taken while revisiting the FLASHRUSH website. The interface loaded and displayed flash-sale states. It documents the Workshop product; it does not establish individual ownership or every member’s deployment contribution.*



#### 2. Understood AI concepts and service selection

Before studying individual services, I distinguished common concepts:

| Concept | Understanding from the exercises |
| --- | --- |
| AI | Methods that enable machines to perform tasks such as recognition, analysis or content generation. |
| Machine Learning | Learning patterns from data to predict or classify rather than writing a separate rule for every case. |
| Deep Learning | A branch of ML using neural networks with multiple layers. |
| Generative AI | Generating new content from inputs, such as text, images or code. |
| Training | Using data to adjust a model's parameters. |
| Inference | Using an existing model to process a new request; this does not mean retraining it. |

I practiced choosing a service by asking whether the available data is text, audio, images or documents and whether the desired output is a translation, transcript, label, extracted data or new content. For example, Translate can handle text translation, while drafting a new answer requires considering a generative model and how its sources will be checked.

Reference: [AI and Machine Learning on AWS](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/machine-learning.html).

![Comparison of Polly and Transcribe service-selection questions](/images/week-11-ai/service-choice.png)

*Two questions from the local RAG results selected the expected source notes on Polly and Transcribe. The review table illustrates service selection using saved results; it is not a student-authored assessment or proof of understanding all AI/ML concepts. The Vietnamese quotations describe text-to-speech and audio-to-text respectively.*



#### 3. Learned specialized AI services through inputs and outputs

| Service | Knowledge explored | Practical result |
| --- | --- | --- |
| Amazon Translate | Translates text between supported languages. | Translated a short library information text into English. |
| Amazon Polly | Converts text into speech; requires a suitable voice, language and engine. | Generated an MP3 from the English text. |
| Amazon Transcribe | Converts audio into text; distinguishes batch from streaming processing. | Completed one MP3 job and compared opening hours, book limits and the loan period. |
| Amazon Comprehend | Analyzes text, including sentiment in supported languages. | The positive/negative labels for two English samples matched the expectations for those samples. |
| Amazon Rekognition | Analyzes images and returns labels with confidence values. | Obtained labels from a schematic car image; some labels were inappropriate. |
| Amazon Textract | Extracts text and data from documents; features have their own support boundaries. | Correctly recognized three printed English lines in the sample image. |

**Direct AWS Console screenshots**

The following images were captured directly from the lab account’s Billing Console, with usage expanded for US East (N. Virginia). They confirm metered service use in the billing period; output correctness still requires comparison with saved API responses. The jobs and lab resources were cleaned up, so these are not screenshots of running jobs. Bills amounts remain estimates.

![Amazon Translate usage in AWS Billing Console](/images/week-11-ai/aws-console-translate-usage.png)

*TranslateText usage recorded: 111 characters.*

![Amazon Polly usage in AWS Billing Console](/images/week-11-ai/aws-console-polly-usage.png)

*SynthesizeSpeech usage recorded: 104 characters.*

![Amazon Comprehend usage in AWS Billing Console](/images/week-11-ai/aws-console-comprehend-usage.png)

*DetectSentiment recorded 6 units; these are metered usage units, not six API calls.*

![Amazon Rekognition usage in AWS Billing Console](/images/week-11-ai/aws-console-rekognition-usage.png)

*ImagesProcessed recorded one processed image.*

![Amazon Transcribe usage in AWS Billing Console](/images/week-11-ai/aws-console-transcribe-usage.png)

*TranscribeAudio recorded 7.811 seconds of audio.*

![Amazon Textract usage in AWS Billing Console](/images/week-11-ai/aws-console-textract-usage.png)

*SyncTextPagesProcessed recorded one document page.*

![Saved Translate, Polly and Comprehend input-output comparison](/images/week-11-ai/aws-service-comparison.png)

*Review table derived from saved AWS responses: Translate returned English text, Polly produced a 46,907-byte MP3 using Joanna, and Comprehend matched the expected labels for two fixtures. This is a screenshot of a reconstructed result table, not the AWS Console. The Vietnamese input and English translation are shown together.*

![Amazon Transcribe transcript from the sample MP3](/images/week-11-ai/transcribe-result.png)

*Screenshot of the saved transcript from a completed Amazon Transcribe job on AWS. The input was English audio generated by Polly; “1700 hours” is retained exactly as returned.*

![Comparison of three lines returned by Amazon Textract](/images/week-11-ai/textract-comparison.png)

*Screenshot of the comparison table from the Textract exercise executed on AWS: all three lines match the sample text. This is a saved lab report result, not an AWS Console screenshot. The Vietnamese headers mean line, reference text, Textract output, comparison and LINE confidence; “Khớp nguyên văn” means an exact match.*

These exercises helped me understand how to combine the services into a pipeline: audio → Transcribe → text → Translate → translated text → Polly → speech. Each stage needs checking before its output moves to the next one, especially numbers, names and times. A transcription error can propagate into the translation and final speech.

![Audio workflow through Transcribe, Translate and Polly](/images/week-11-ai/ai-audio-flow.en.svg)

*Conceptual diagram showing how the services can be combined. The exercises tested individual services separately; the full illustrated pipeline has not been deployed as an automated system.*

I also learned that high confidence or API success is insufficient to establish content correctness. I retained inappropriate Rekognition labels for comparison and checked Transcribe's content rather than only its job status. These results apply only to the small samples tested.

References: [Translate](https://docs.aws.amazon.com/translate/latest/dg/what-is.html), [Polly](https://docs.aws.amazon.com/polly/latest/dg/what-is.html), [Transcribe](https://docs.aws.amazon.com/transcribe/latest/dg/what-is.html), [Comprehend](https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html), [Rekognition](https://docs.aws.amazon.com/rekognition/latest/dg/what-is.html), [Textract](https://docs.aws.amazon.com/textract/latest/dg/what-is.html).

#### 4. Distinguished Bedrock, SageMaker AI, RAG, fine-tuning and agents

| Topic | Role and distinction |
| --- | --- |
| Amazon Bedrock | Accesses managed foundation models; requires a suitable model, API, Region and output limit. |
| SageMaker AI | Supports ML workflows such as data preparation, training, evaluation and model deployment. |
| Prompts and tokens | A prompt carries instructions/context sent to a model; tokens are processing units related to limits and costs. |
| RAG | Retrieves relevant documents and uses that information when answering; does not itself update model weights. |
| Fine-tuning | Adjusts model weights using data for a particular objective; requires evaluation before and after training. |
| Agent | Combines a model with tools and a workflow; tool arguments, permissions and action limits need validation. |

I ran a local RAG exercise over ten AWS notes to observe retrieval and evidence selection separately. After revisions, the fixed set passed 12/16 cases and the new-question set passed 7/8. Some questions retrieved the right source but the model selected no evidence, so I did not treat it as a complete question-answering system.

In the Iris ML exercise, I split training/test data, trained and evaluated a model, then saved and reloaded it. It achieved 91.11% on 45 test samples. This ran locally to illustrate the ML lifecycle; it was not an AWS SageMaker Training Job.

In the agent exercise, the model could select one read-only document-search tool. Seven cases passed within the scope of tool selection, expected-reference presence and rejection of some out-of-scope requests. For fine-tuning, I chose evaluation first and did not change weights without establishing whether that was the appropriate approach.

![Comparison of local RAG, Iris ML and agent test results](/images/week-11-ai/local-evaluation.png)

*Review of RAG pass counts, Iris accuracy and confusion matrix, and bounded agent tests. Values come from saved local result files; these branches have not been deployed on SageMaker or Bedrock Agents. The table distinguishes fixed and new RAG cases, train/test sizes, baseline, model reload checks and rejected invalid actions.*

References: [Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html), [SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html), [Knowledge Bases and RAG](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html).

#### 5. Checked usage prerequisites and output quality

When calling services, I separated IAM permissions, model access, quotas and costs. Nova Micro had zero quota in the checked Region. GPT-5.6 Luna had positive quotas, but the actual request returned HTTP 401 stating that the model was unavailable to the account. An AWS Support case was submitted; the automated response declined access at that time. Successful Bedrock inference has not been demonstrated.

In Billing, I compared usage, credit and bill status. December Bills remains Pending, displays an estimated total of USD 0.00 and has no final invoice yet. Remaining credit does not mean all charges have been offset, and the displayed estimate is not a final conclusion.

AWS exercise outputs and temporary-resource cleanup checks were saved. This week, I practiced checking both successful results and errors, distinguishing executed exercises from newly explored concepts, and recording what still needs verification before deployment.

![Amazon Nova Micro quota in Service Quotas Console](/images/week-11-ai/aws-console-nova-micro-quota.png)

*Direct Service Quotas screenshot: the applied account-level token-per-minute quota is 0, while the AWS default is 4,000,000. This is Amazon Nova Micro’s on-demand quota in us-east-1, code L-CFA4FA0D; the default is not the account’s effective quota.*

![Saved Bedrock access error and invoice lookup comparison](/images/week-11-ai/bedrock-billing.png)

*Review of saved AWS responses: the model call returned HTTP 401, and no invoice existed for the December period being checked. There was no Bedrock answer to evaluate; invoice_count of zero does not establish a final USD 0 bill. This is not a newly read Console status.*

References: [Model access](https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html), [Bedrock quotas](https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html), [Bills and invoices](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/getting-viewing-bill.html).
